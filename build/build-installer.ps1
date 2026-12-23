# Biên dịch trình cài đặt trực tuyến TOEIC600-Setup.exe (tải TOEIC600.exe từ GitHub Releases).
# Cách dùng:
#   .\build\build-installer.ps1 -Repo "username/ten-repo"
#   .\build\build-installer.ps1 -Repo "username/ten-repo" -Out "D:\Toeic\download.exe"
param(
  [string]$Repo,
  [string]$Out
)
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot
if (-not $Out) { $Out = "$root\TOEIC600-Setup.exe" }

# Nếu không truyền -Repo, tự đọc từ git remote origin
if (-not $Repo) {
  $remote = (& git -C $root remote get-url origin 2>$null)
  if ($remote -match 'github\.com[:/]([^/]+/[^/\.]+?)(?:\.git)?$') {
    $Repo = $Matches[1]
  }
}
if (-not $Repo -or $Repo -notmatch '^[^/\s]+/[^/\s]+$') {
  throw 'Hãy truyền -Repo dạng "username/ten-repo" (ví dụ: .\build\build-installer.ps1 -Repo "DuongchuHu/toeic600").'
}

$url = "https://github.com/$Repo/releases/latest/download/TOEIC600.exe"
$csc = "$env:WINDIR\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
$cfgFile = Join-Path $env:TEMP ("toeic_cfg_" + [Guid]::NewGuid().ToString('N') + ".cs")

@"
static class InstallerConfig
{
    public const string Repo = "$Repo";
    public const string DownloadUrl = "$url";
}
"@ | Set-Content -Path $cfgFile -Encoding UTF8

try {
  & $csc /nologo /target:winexe /platform:x64 /optimize+ /codepage:65001 `
    "/reference:System.IO.Compression.dll" "/reference:System.IO.Compression.FileSystem.dll" `
    "/out:$Out" "/win32icon:$PSScriptRoot\app.ico" "/win32manifest:$PSScriptRoot\app.manifest" `
    "$PSScriptRoot\Installer.cs" "$cfgFile"
  if ($LASTEXITCODE -ne 0) { throw 'Biên dịch trình cài đặt lỗi.' }
}
finally {
  if (Test-Path $cfgFile) { Remove-Item $cfgFile -Force }
}

Write-Host "Đã tạo xong: $Out"
Write-Host "Link tải nhúng bên trong: $url"
Get-Item $Out | Select-Object Name, Length
