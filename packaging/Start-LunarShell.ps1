#Requires -Version 7.6
$ErrorActionPreference = 'Stop'
Import-Module (Join-Path $PSScriptRoot 'src/LunarShell/LunarShell.psd1') -ErrorAction Stop
lunar help

Enable-LunarPrompt
