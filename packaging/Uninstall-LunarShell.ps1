#Requires -Version 7.6
[CmdletBinding(SupportsShouldProcess,ConfirmImpact='High')]
param()
$ErrorActionPreference = 'Stop'
if (-not $IsWindows) { throw 'Windows only.' }
$base = Join-Path ([Environment]::GetFolderPath('LocalApplicationData')) 'LunarShell'
$target = Join-Path $base '2.0.0-alpha1'
if (-not (Test-Path -LiteralPath $target)) { Write-Host 'Version not installed.'; return }
foreach ($path in @($base,$target)) {
    if ((Get-Item -LiteralPath $path -Force).Attributes -band [IO.FileAttributes]::ReparsePoint) { throw 'Refusing to remove a redirected installation.' }
}
if ($PSCmdlet.ShouldProcess($target,'Remove installed alpha version')) {
    try {
        Write-Progress -Activity 'Lunar Shell removal' -Status 'Removing version files' -PercentComplete 50
        Remove-Item -LiteralPath $target -Recurse -Force
    } finally { Write-Progress -Activity 'Lunar Shell removal' -Completed }
}
