#Requires -Version 7.6
[CmdletBinding(SupportsShouldProcess)]
param()
$ErrorActionPreference = 'Stop'
if (-not $IsWindows) { throw 'Lunar Shell currently targets Windows.' }
$root = Join-Path $PSScriptRoot '..'
$base = Join-Path ([Environment]::GetFolderPath('LocalApplicationData')) 'LunarShell'
$target = Join-Path $base '2.0.0-alpha1'
if (Test-Path -LiteralPath $target) { throw 'This version is already installed. No files were changed.' }
if (-not $PSCmdlet.ShouldProcess($target,'Install Lunar Shell for current user')) { return }
$stage = Join-Path $base ([guid]::NewGuid().ToString())
try {
    Write-Progress -Activity 'Lunar Shell installation' -Status 'Preparing files' -PercentComplete 10
    New-Item -ItemType Directory -Path $stage -Force | Out-Null
    foreach ($name in @('src','assets')) {
        Copy-Item -LiteralPath (Join-Path $root $name) -Destination $stage -Recurse
    }
    Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'Start-LunarShell.ps1') -Destination $stage
    Write-Progress -Activity 'Lunar Shell installation' -Status 'Validating module' -PercentComplete 65
    $manifest = Join-Path $stage 'src/LunarShell/LunarShell.psd1'
    Test-ModuleManifest -Path $manifest -ErrorAction Stop | Out-Null
    Write-Progress -Activity 'Lunar Shell installation' -Status 'Finalizing' -PercentComplete 90
    [IO.Directory]::Move($stage,$target)
    Write-Host "Installed: $target"
    Write-Host "Launch: pwsh -NoProfile -File `"$(Join-Path $target 'Start-LunarShell.ps1')`""
} finally {
    if (Test-Path -LiteralPath $stage) { Remove-Item -LiteralPath $stage -Recurse -Force }
    Write-Progress -Activity 'Lunar Shell installation' -Completed
}
