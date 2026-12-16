$script:LunarPromptActive = $false
$script:LunarPreviousPrompt = $null
$script:LunarOwnedPrompt = $null

function Get-LunarSettingsPath {
    if ($env:LUNAR_CONFIG_HOME) {
        return Join-Path $env:LUNAR_CONFIG_HOME 'settings.json'
    }

    Join-Path (
        [Environment]::GetFolderPath('LocalApplicationData')
    ) 'LunarShell/settings.json'
}

function Get-LunarSettings {
    $Path = Get-LunarSettingsPath

    Get-LunarConfiguration -Path $Path
}

function Set-LunarSettings {
    [CmdletBinding()]
    param(
        [ValidateSet('ru','en')]
        [string]$Language,

        [bool]$Color,

        [bool]$Animations,

        [ValidateSet('minimal','silent')]
        [string]$Startup
    )

    $Current = Get-LunarSettings

    $Data = [ordered]@{
        language = $Current.language
        color = $Current.color
        animations = $Current.animations
        startup = $Current.startup
    }

    foreach ($Key in @('Language','Color','Animations','Startup')) {
        if ($PSBoundParameters.ContainsKey($Key)) {
            $Data[$Key.ToLowerInvariant()] = $PSBoundParameters[$Key]
        }
    }

    $Path = Get-LunarSettingsPath
    $Directory = Split-Path $Path -Parent

    [IO.Directory]::CreateDirectory($Directory) | Out-Null

    $Temporary = Join-Path $Directory (
        '.settings-' + [guid]::NewGuid().ToString('N') + '.tmp'
    )

    try {
        $Json = ConvertTo-Json -InputObject $Data -Depth 4

        [IO.File]::WriteAllText(
            $Temporary,
            $Json,
            [Text.UTF8Encoding]::new($false)
        )

        [IO.File]::Move($Temporary, $Path, $true)
    }
    finally {
        if ([IO.File]::Exists($Temporary)) {
            [IO.File]::Delete($Temporary)
        }
    }

    Get-LunarSettings
}

function Get-LunarCommandCatalog {
    param([string]$Search = '')

    $Settings = Get-LunarSettings
    $Language = $Settings.language

    $Catalog = Get-Content -LiteralPath (
        Join-Path (Get-LunarSharedRoot) 'contracts/commands.json'
    ) -Raw | ConvertFrom-Json

    foreach ($Command in $Catalog.commands) {
        $Description = $Command.$Language

        if (
            -not $Search -or
            $Command.id -like "*$Search*" -or
            $Description -like "*$Search*"
        ) {
            [pscustomobject]@{
                Command = "lunar $($Command.id)"
                Description = $Description
            }
        }
    }
}

function Enable-LunarPrompt {
    if ($script:LunarPromptActive) {
        return
    }

    $Existing = Get-Command -Name prompt -CommandType Function `
        -ErrorAction SilentlyContinue

    if ($Existing) {
        $script:LunarPreviousPrompt = $Existing.ScriptBlock
    }

    $Settings = Get-LunarSettings

    $UseColor = (
        $Settings.color -and
        $Host.UI.SupportsVirtualTerminal -and
        -not $env:NO_COLOR
    )

    $PromptBlock = {
        $Succeeded = $?

        $Location = $ExecutionContext.SessionState.Path.CurrentLocation.Path
        $Location = $Location -replace '[\x00-\x1f\x7f-\x9f]', '?'

        $HomePath = [Environment]::GetFolderPath('UserProfile')

        if ($Location -eq $HomePath) {
            $Location = '~'
        }
        elseif ($Location.StartsWith(
            $HomePath + [IO.Path]::DirectorySeparatorChar,
            [StringComparison]::OrdinalIgnoreCase
        )) {
            $Location = '~' + $Location.Substring($HomePath.Length)
        }

        $UserName = [Environment]::UserName
        $Computer = [Environment]::MachineName
        $Clock = Get-Date -Format 'HH:mm:ss'
        $Mark = if ($Succeeded) { '+' } else { '!' }

        if ($UseColor) {
            $Esc = [char]27
            $Gold = "${Esc}[38;2;255;223;0m"
            $Muted = "${Esc}[38;2;184;184;192m"
            $Dim = "${Esc}[38;2;140;140;150m"
            $Reset = "${Esc}[0m"

            $State = if ($Succeeded) {
                "${Esc}[38;2;166;223;79m"
            }
            else {
                "${Esc}[38;2;255;102;102m"
            }

            return (
                "`n${Gold}LUNAR${Reset} " +
                "${Dim}[$Clock]${Reset} " +
                "${State}$Mark${Reset}`n" +
                "${Gold}$UserName${Dim}@${Muted}$Computer " +
                "${Reset}$Location`n${Gold}>${Reset} "
            )
        }

        return "`nLUNAR [$Clock] $Mark`n$UserName@$Computer $Location`n> "
    }.GetNewClosure()

    Set-Item -LiteralPath Function:global:prompt -Value $PromptBlock

    $script:LunarOwnedPrompt = (
        Get-Command -Name prompt -CommandType Function
    ).ScriptBlock

    $script:LunarPromptActive = $true
}

function Disable-LunarPrompt {
    if (-not $script:LunarPromptActive) {
        return
    }

    $Current = Get-Command -Name prompt -CommandType Function `
        -ErrorAction SilentlyContinue

    if (
        $Current -and
        [object]::ReferenceEquals(
            $Current.ScriptBlock,
            $script:LunarOwnedPrompt
        )
    ) {
        if ($script:LunarPreviousPrompt) {
            Set-Item -LiteralPath Function:global:prompt `
                -Value $script:LunarPreviousPrompt
        }
        else {
            Remove-Item -LiteralPath Function:global:prompt
        }
    }

    $script:LunarPromptActive = $false
    $script:LunarPreviousPrompt = $null
    $script:LunarOwnedPrompt = $null
}

function lunar {
    param(
        [ValidateSet(
            'help','status','theme','settings',
            'ecosystem','welcome','enable','disable'
        )]
        [string]$Command = 'help',

        [string]$Search = ''
    )

    switch ($Command) {
        'help' {
            Get-LunarCommandCatalog -Search $Search
        }
        'status' {
            Get-LunarStatus
        }
        'theme' {
            Get-LunarTheme
        }
        'settings' {
            Get-LunarSettings
        }
        'ecosystem' {
            (Get-LunarEcosystem).products |
                Select-Object id,name
        }
        'welcome' {
            Show-LunarWelcome
            Get-LunarCommandCatalog
        }
        'enable' {
            Enable-LunarPrompt
        }
        'disable' {
            Disable-LunarPrompt
        }
    }
}