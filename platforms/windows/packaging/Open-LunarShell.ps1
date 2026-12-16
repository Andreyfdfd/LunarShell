#Requires -Version 7.6
$ErrorActionPreference = 'Stop'

$Manifest = Join-Path $PSScriptRoot 'src/LunarShell/LunarShell.psd1'

if (-not (Test-Path -LiteralPath $Manifest)) {
    $Manifest = Join-Path $PSScriptRoot '../src/LunarShell/LunarShell.psd1'
}

Import-Module $Manifest -Force

$Settings = Get-LunarSettings

Enable-LunarPrompt

if ($Settings.startup -eq 'minimal') {
    Write-Host 'Lunar Shell | lunar help' -ForegroundColor Yellow
}