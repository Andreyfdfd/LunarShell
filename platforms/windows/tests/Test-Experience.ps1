#Requires -Version 7.6
$ErrorActionPreference = 'Stop'

$Manifest = Join-Path $PSScriptRoot '../src/LunarShell/LunarShell.psd1'
$Temp = Join-Path ([IO.Path]::GetTempPath()) (
    'LunarTest-' + [guid]::NewGuid().ToString('N')
)

$PreviousConfig = $env:LUNAR_CONFIG_HOME
$env:LUNAR_CONFIG_HOME = $Temp

try {
    Import-Module $Manifest -Force

    if ((Get-LunarSettings).language -ne 'ru') {
        throw 'Unexpected default language.'
    }

    Set-LunarSettings -Language en -Color $false | Out-Null

    $Settings = Get-LunarSettings

    if ($Settings.language -ne 'en' -or $Settings.color) {
        throw 'Settings roundtrip failed.'
    }

    $Commands = @(lunar help)

    if ($Commands.Count -ne 6) {
        throw 'Command catalog incomplete.'
    }

    $Search = @(lunar help ecosystem)

    if ($Search.Count -ne 1) {
        throw 'Command search failed.'
    }

    $Original = (Get-Command -Name prompt -CommandType Function).ScriptBlock

    Enable-LunarPrompt

    if ((prompt) -notmatch 'Lunar') {
        throw 'Lunar prompt not active.'
    }

    Disable-LunarPrompt

    $Restored = (Get-Command -Name prompt -CommandType Function).ScriptBlock

    if ($Original.ToString() -ne $Restored.ToString()) {
        throw 'Original prompt was not restored.'
    }

    Write-Host '[PASS] Windows experience regression'
}
finally {
    Remove-Module LunarShell -ErrorAction SilentlyContinue
    $env:LUNAR_CONFIG_HOME = $PreviousConfig
}