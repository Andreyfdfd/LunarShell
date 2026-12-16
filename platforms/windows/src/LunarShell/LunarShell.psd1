@{
    RootModule = 'LunarShell.psm1'
    ModuleVersion = '2.0.0'
    GUID = 'a4826ef5-45db-4c8b-8b64-723b90b2e850'
    Author = 'Lunar'
    PowerShellVersion = '7.6'
    FunctionsToExport = @('Disable-LunarPrompt','Enable-LunarPrompt','Get-LunarCommandCatalog','Get-LunarConfiguration','Get-LunarEcosystem','Get-LunarLocale','Get-LunarSettings','Get-LunarStatus','Get-LunarTheme','lunar','Set-LunarSettings','Show-LunarEcosystem','Show-LunarHelp','Show-LunarWelcome')
    CmdletsToExport = @()
    VariablesToExport = @()
    AliasesToExport = @()
    PrivateData = @{ PSData = @{ Prerelease = 'alpha1' } }
}
