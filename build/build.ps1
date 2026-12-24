# Đóng gói app thành TOEIC600.exe bằng trình biên dịch C# có sẵn trong Windows.
param(
  [string]$Out,
  [string]$Version,
  [string]$Repo
)
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot
if (-not $Out) { $Out = "$root\TOEIC600.exe" }
if (-not $Version) {
  $verFile = "$PSScriptRoot\version.txt"
  if (Test-Path $verFile) { $Version = (Get-Content $verFile -Raw).Trim() }
}
if (-not $Version) { $Version = '1.0.0' }
if (-not $Repo) {
  $remote = (& git -C $root remote get-url origin 2>$null)
  if ($remote -match 'github\.com[:/]([^/]+/[^/\.]+?)(?:\.git)?$') { $Repo = $Matches[1] }
}
if (-not $Repo) { $Repo = 'LgTVing/TOEIC600' }

$metaFile = Join-Path $env:TEMP ("toeic_meta_" + [Guid]::NewGuid().ToString('N') + ".cs")
@"
static class AppMeta
{
    public const string Version = "$Version";
    public const string Repo = "$Repo";
}
"@ | Set-Content -Path $metaFile -Encoding UTF8

$csc = "$env:WINDIR\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
$lib = "$PSScriptRoot\lib"
$cscArgs = @('/nologo', '/target:winexe', '/platform:x64', '/optimize+', '/codepage:65001',
  "/out:$Out", "/win32icon:$PSScriptRoot\app.ico", "/win32manifest:$PSScriptRoot\app.manifest",
  "/reference:System.IO.Compression.dll", "/reference:System.IO.Compression.FileSystem.dll",
  "/reference:$lib\Microsoft.Web.WebView2.Core.dll", "/reference:$lib\Microsoft.Web.WebView2.WinForms.dll")
foreach ($f in Get-ChildItem $lib -Filter *.dll) { $cscArgs += "/resource:$($f.FullName),lib/$($f.Name)" }
foreach ($n in 'index.html', 'app.js', 'data.js', 'data2.js', 'data3.js', 'data4.js', 'data5.js', 'data6.js', 'data7.js', 'data8.js', 'data9.js', 'photos.js', 'words2.js', 'words3.js', 'sample.js', 'sample2.js', 'words4.js', 'words5.js', 'more.js', 'lessons.js', 'lessons2.js', 'course1.js', 'course2.js', 'course3.js', 'course4.js', 'vnu.js', 'vnu2.js', 'vnu3.js', 'vnu-mh.js', 'vnu-tl.js', 'why5.js', 'why12.js', 'why34.js', 'why6.js', 'why7.js', 'dictation.js', 'tsl.js', 'ipa.js', 'voice.js', 'clips.js', 'app.css', 'fonts.css', 'icon.svg') { $cscArgs += "/resource:$root\$n,web/$n" }
foreach ($d in 'img', 'fonts', 'voice') { foreach ($f in Get-ChildItem "$root\$d" -File) { $cscArgs += "/resource:$($f.FullName),web/$d/$($f.Name)" } }
# Hơn một nghìn tệp nên phải truyền tham số qua tệp, dòng lệnh Windows có giới hạn độ dài.
$rsp = [IO.Path]::GetTempFileName()
try {
  @($cscArgs) + @("$PSScriptRoot\Program.cs", $metaFile) | ForEach-Object { '"' + $_ + '"' } | Set-Content $rsp -Encoding UTF8
  & $csc "@$rsp"
  $code = $LASTEXITCODE
}
finally {
  if (Test-Path $rsp) { Remove-Item $rsp -Force }
  if (Test-Path $metaFile) { Remove-Item $metaFile -Force }
}
if ($code -ne 0) { throw 'Biên dịch lỗi.' }
Write-Host "Đã đóng gói phiên bản v$Version (repo: $Repo)"
Get-Item $Out | Select-Object Name, Length
