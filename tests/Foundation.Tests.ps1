BeforeAll {
    Import-Module (Join-Path $PSScriptRoot '../src/LunarShell/LunarShell.psd1') -Force
}
Describe 'Lunar Foundation' {
    It 'Uses the exact Lunar accent' {
        (Get-LunarTheme).colors.accent | Should -Be '#ffdf00'
    }
    It 'Disables AI execution by default' {
        (Get-LunarStatus).AIExecutionEnabled | Should -BeFalse
    }
    It 'Exposes a status command' {
        (lunar status).Name | Should -Be 'Lunar Shell'
    }
}
