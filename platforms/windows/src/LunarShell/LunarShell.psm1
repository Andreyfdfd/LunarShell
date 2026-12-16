Set-StrictMode -Version Latest
. (Join-Path $PSScriptRoot 'Private/Configuration.ps1')
. (Join-Path $PSScriptRoot 'Private/Prompt.ps1')
$script:TokenPath = Join-Path $PSScriptRoot '../../shared/design/design_tokens.json'
if (-not (Test-Path -LiteralPath $script:TokenPath)) {
    $script:TokenPath = Join-Path $PSScriptRoot '../../../../shared/design/design_tokens.json'
}
function Get-LunarTheme {
    [CmdletBinding()]
    param()
    Get-Content -LiteralPath $script:TokenPath -Raw -ErrorAction Stop | ConvertFrom-Json
}
function Get-LunarStatus {
    [CmdletBinding()]
    param()
    [pscustomobject]@{
        Name = 'Lunar Shell'
        Version = '2.0.0-alpha1'
        PowerShell = $PSVersionTable.PSVersion.ToString()
        Platform = [System.Runtime.InteropServices.RuntimeInformation]::OSDescription
        AIExecutionEnabled = $false
    }
}
function lunar {
    [CmdletBinding()]
    param([ValidateSet('help','status','theme')][string]$Command = 'help')
    switch ($Command) {
        'status' { Get-LunarStatus }
        'theme' { Get-LunarTheme }
        'help' { 'Lunar Shell | lunar help | lunar status | lunar theme' }
    }
}
Export-ModuleMember -Function Get-LunarTheme,Get-LunarStatus,Get-LunarConfiguration,Enable-LunarPrompt,lunar


. (Join-Path $PSScriptRoot 'Private/Shared.ps1')

Export-ModuleMember -Function Get-LunarLocale,Get-LunarEcosystem


. (Join-Path $PSScriptRoot 'Private/Experience.ps1')

$ExecutionContext.SessionState.Module.OnRemove = {
    Disable-LunarPrompt
}

Export-ModuleMember -Function lunar,Enable-LunarPrompt,Disable-LunarPrompt,Get-LunarSettings,Set-LunarSettings,Get-LunarCommandCatalog


. (Join-Path $PSScriptRoot 'Private/Visual.ps1')

Export-ModuleMember -Function Show-LunarWelcome,Show-LunarHelp,Show-LunarEcosystem
