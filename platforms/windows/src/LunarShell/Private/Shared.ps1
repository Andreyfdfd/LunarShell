function Get-LunarSharedRoot {
    $Candidates = @(
        (Join-Path $PSScriptRoot '../../../shared'),
        (Join-Path $PSScriptRoot '../../../../../shared')
    )

    foreach ($Candidate in $Candidates) {
        if (Test-Path -LiteralPath (
            Join-Path $Candidate 'design/design_tokens.json'
        )) {
            return [IO.Path]::GetFullPath($Candidate)
        }
    }

    throw 'Lunar shared assets not found.'
}

function Get-LunarLocale {
    param(
        [ValidateSet('ru','en')]
        [string]$Language = 'ru'
    )

    Get-Content -LiteralPath (
        Join-Path (Get-LunarSharedRoot) "locales/$Language.json"
    ) -Raw | ConvertFrom-Json
}

function Get-LunarEcosystem {
    Get-Content -LiteralPath (
        Join-Path (Get-LunarSharedRoot) 'contracts/ecosystem.json'
    ) -Raw | ConvertFrom-Json
}