#Requires -Version 7.6
[CmdletBinding()]
param(
    [Parameter(Mandatory)]
    [string]$OutputDirectory
)

$ErrorActionPreference = 'Stop'
$Platform = Split-Path $PSScriptRoot -Parent
$Root = [IO.Path]::GetFullPath(
    (Join-Path $Platform '../..')
)

$Output = [IO.Path]::GetFullPath($OutputDirectory)

if (Test-Path -LiteralPath $Output) {
    throw 'Output directory already exists.'
}

try {
    Write-Progress -Activity 'Lunar preview' `
        -Status 'Preparing package' -PercentComplete 10

    New-Item -ItemType Directory -Path $Output | Out-Null

    Copy-Item (Join-Path $Platform 'src') `
        (Join-Path $Output 'src') -Recurse

    Copy-Item (Join-Path $Root 'shared') `
        (Join-Path $Output 'shared') -Recurse

    Write-Progress -Activity 'Lunar preview' `
        -Status 'Creating launcher' -PercentComplete 60

    $Launcher = @"
#Requires -Version 7.6
Import-Module (Join-Path `$PSScriptRoot 'src/LunarShell/LunarShell.psd1') -Force
Enable-LunarPrompt
"@

    Set-Content -LiteralPath (
        Join-Path $Output 'Start-LunarShell.ps1'
    ) -Value $Launcher -Encoding utf8

    Write-Progress -Activity 'Lunar preview' `
        -Status 'Validating manifest' -PercentComplete 90

    Test-ModuleManifest (
        Join-Path $Output 'src/LunarShell/LunarShell.psd1'
    ) | Out-Null

    Write-Host "[OK] Preview package: $Output"
}
finally {
    Write-Progress -Activity 'Lunar preview' -Completed
}