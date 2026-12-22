# Đóng gói app thành TOEIC600.exe bằng trình biên dịch C# có sẵn trong Windows.
param([string]$Out)
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot
if (-not $Out) { $Out = "$root\TOEIC600.exe" }
$csc = "$env:WINDIR\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
$lib = "$PSScriptRoot\lib"
$cscArgs = @('/nologo', '/target:winexe', '/platform:x64', '/optimize+', '/codepage:65001',
  "/out:$Out", "/win32icon:$PSScriptRoot\app.ico", "/win32manifest:$PSScriptRoot\app.manifest",
  "/reference:$lib\Microsoft.Web.WebView2.Core.dll", "/reference:$lib\Microsoft.Web.WebView2.WinForms.dll")
foreach ($f in Get-ChildItem $lib -Filter *.dll) { $cscArgs += "/resource:$($f.FullName),lib/$($f.Name)" }
foreach ($n in 'index.html', 'app.js', 'data.js', 'data2.js', 'data3.js', 'data4.js', 'data5.js', 'photos.js', 'words2.js', 'words3.js', 'sample.js', 'sample2.js', 'words4.js', 'more.js', 'lessons.js', 'lessons2.js', 'dictation.js', 'tsl.js', 'ipa.js', 'voice.js', 'clips.js', 'app.css', 'fonts.css', 'icon.svg') { $cscArgs += "/resource:$root\$n,web/$n" }
foreach ($d in 'img', 'fonts', 'voice') { foreach ($f in Get-ChildItem "$root\$d" -File) { $cscArgs += "/resource:$($f.FullName),web/$d/$($f.Name)" } }
# Hơn một nghìn tệp nên phải truyền tham số qua tệp, dòng lệnh Windows có giới hạn độ dài.
$rsp = [IO.Path]::GetTempFileName()
@($cscArgs) + @("$PSScriptRoot\Program.cs") | ForEach-Object { '"' + $_ + '"' } | Set-Content $rsp -Encoding UTF8
& $csc "@$rsp"
$code = $LASTEXITCODE
Remove-Item $rsp
if ($code -ne 0) { throw 'Biên dịch lỗi.' }
Get-Item $Out | Select-Object Name, Length
