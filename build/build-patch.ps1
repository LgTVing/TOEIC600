# Đóng gói bản cập nhật nhẹ patch.zip: toàn bộ HTML/JS/CSS, kèm ảnh/audio thêm hoặc sửa kể từ bản .exe gốc.
# Cách dùng:
#   .\build\build-patch.ps1
# build\version.txt      : số của bản sắp phát hành.
# build\base-version.txt : bản .exe cũ nhất dùng được patch này. Máy có .exe cũ hơn sẽ tự tải TOEIC600.exe đầy đủ.
#   Sửa Program.cs, build\lib, hoặc thêm quá nhiều ảnh/audio: ghi số bản mới vào cả hai tệp để mọi máy tải .exe.
param(
  [string]$Out,
  [string]$Version,
  [string]$Base
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$root = Split-Path $PSScriptRoot
if (-not $Out) { $Out = "$root\patch.zip" }
if (-not $Version) {
  $verFile = "$PSScriptRoot\version.txt"
  if (Test-Path $verFile) { $Version = (Get-Content $verFile -Raw).Trim() }
}
if (-not $Version) { throw 'Thiếu số phiên bản trong build\version.txt hoặc tham số -Version.' }

if (-not $Base) { $Base = (Get-Content "$PSScriptRoot\base-version.txt" -Raw).Trim() }
if ([Version]$Base -gt [Version]$Version) {
  throw "build\version.txt đang là $Version, thấp hơn bản .exe gốc $Base trong build\base-version.txt. Hãy tăng version.txt trước."
}
if ((Get-Content "$root\app.js" -Raw -Encoding UTF8) -notmatch "postMessage\('ready'\)") {
  throw "app.js thiếu host.postMessage('ready'): app sẽ coi bản vá này là lỗi và quay về bản trước."
}

# git ghi cảnh báo ra stderr, mà ErrorAction Stop trong PowerShell 5.1 coi đó là lỗi, nên phải tạm nới.
function Invoke-Git {
  $ErrorActionPreference = 'Continue'
  $r = & git -C $root @args 2>$null
  if ($LASTEXITCODE -ne 0) { throw "git $($args -join ' ') lỗi." }
  $r
}

# Tự đọc toàn bộ danh sách file <script src="..."> từ index.html + file web cố định
$files = New-Object System.Collections.Generic.HashSet[string] ([StringComparer]::OrdinalIgnoreCase)
foreach ($f in @('index.html', 'app.css', 'fonts.css', 'icon.svg', 'manifest.webmanifest')) {
  if (Test-Path "$root\$f") { [void]$files.Add($f) }
}
$indexHtml = Get-Content "$root\index.html" -Raw -Encoding UTF8
foreach ($m in [regex]::Matches($indexHtml, 'src="([^"]+)"')) {
  $rel = $m.Groups[1].Value
  if ($rel -notmatch '^https?://' -and (Test-Path "$root\$rel")) {
    [void]$files.Add($rel)
  }
}

# Luôn so với tag của bản .exe gốc (không phải bản liền trước), nên patch nào cũng đủ ảnh/audio cho mọi máy từ bản gốc trở lên.
if ([Version]$Base -lt [Version]$Version) {
  $tag = "v$Base"
  if (-not (Invoke-Git tag --list $tag)) { throw "Chưa có tag $tag trong git nên không biết ảnh/audio nào là mới. Hãy tạo tag cho bản .exe gốc." }
  if (Invoke-Git diff --name-only $tag '--' build/Program.cs build/lib build/app.ico build/app.manifest) {
    throw "Program.cs hoặc thư viện đã đổi kể từ $tag, mà patch không chứa phần này. Hãy ghi $Version vào build\base-version.txt và phát hành kèm TOEIC600.exe."
  }
  $changed = Invoke-Git diff --name-only --no-renames --diff-filter=AM $tag '--' img/ voice/ fonts/
  $untracked = Invoke-Git ls-files --others --exclude-standard '--' img/ voice/ fonts/
  foreach ($rel in @($changed) + @($untracked)) {
    if ($rel -and (Test-Path (Join-Path $root $rel))) {
      [void]$files.Add(($rel -replace '\\', '/'))
    }
  }
}

if (Test-Path $Out) { Remove-Item $Out -Force }
$zip = [System.IO.Compression.ZipFile]::Open($Out, [System.IO.Compression.ZipArchiveMode]::Create)
try {
  foreach ($rel in ($files | Sort-Object)) {
    $src = Join-Path $root ($rel -replace '/', '\')
    $entryName = $rel -replace '\\', '/'
    [void][System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
      $zip, $src, $entryName, [System.IO.Compression.CompressionLevel]::Optimal)
  }
  # Ghi số phiên bản và bản .exe gốc vào trong patch.zip, app đối chiếu trước khi cài
  foreach ($meta in @(@('version.txt', $Version), @('base.txt', $Base))) {
    $entry = $zip.CreateEntry($meta[0], [System.IO.Compression.CompressionLevel]::Optimal)
    $sw = New-Object System.IO.StreamWriter($entry.Open(), (New-Object System.Text.UTF8Encoding($false)))
    try { $sw.Write($meta[1]) } finally { $sw.Dispose() }
  }
}
finally {
  $zip.Dispose()
}

$info = Get-Item $Out
Write-Host ("Đã tạo patch.zip phiên bản v{0} (cần .exe từ v{1}): {2} tệp, {3:N1} KB" -f $Version, $Base, $files.Count, ($info.Length / 1KB))
if ($Base -eq $Version) { Write-Host 'Bản này là bản .exe gốc: phải đính kèm TOEIC600.exe, máy cũ sẽ tải .exe chứ không dùng patch.' }
Get-Item $Out | Select-Object Name, Length
