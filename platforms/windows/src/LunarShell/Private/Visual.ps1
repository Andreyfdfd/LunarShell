function Write-LunarText {
    param(
        [string]$Text = '',
        [string]$Color = 'text',
        [switch]$NoNewline
    )

    $Settings = Get-LunarSettings

    $Palette = @{
        accent  = '255;223;0'
        gold    = '173;131;29'
        text    = '255;255;255'
        muted   = '184;184;192'
        dim     = '140;140;150'
        success = '166;223;79'
        danger  = '255;102;102'
    }

    if (
        $Settings.color -and
        $Host.UI.SupportsVirtualTerminal -and
        -not $env:NO_COLOR -and
        $Palette.ContainsKey($Color)
    ) {
        $Esc = [char]27
        $Text = "${Esc}[38;2;$($Palette[$Color])m${Text}${Esc}[0m"
    }

    Write-Host $Text -NoNewline:$NoNewline
}

function Show-LunarWelcome {
    param([switch]$Compact)

    $Settings = Get-LunarSettings
    $Russian = $Settings.language -eq 'ru'

    Write-Host ''

    if (-not $Compact) {
        Write-LunarText '      .-"""-.        ' gold
        Write-LunarText '    ."    .-""       ' accent
        Write-LunarText '   /     /           ' accent
        Write-LunarText '  |     |    /\_/\   ' accent
        Write-LunarText '   \     \  ( o.o )  ' accent
        Write-LunarText '    ".    "-.> ^ <   ' gold
        Write-LunarText '      "-.__.-"       ' gold
        Write-Host ''
    }

    Write-LunarText '  L U N A R   S H E L L' accent
    Write-LunarText '  2.0 ALPHA / WINDOWS' dim

    Write-Host ''
    Write-LunarText '  ------------------------------------------' gold

    if ($Russian) {
        Write-LunarText '  Твоё пространство. Твои инструменты.' muted
    }
    else {
        Write-LunarText '  Your space. Your tools.' muted
    }

    Write-LunarText "  PowerShell $($PSVersionTable.PSVersion)" dim

    Write-Host ''

    Write-LunarText '  lunar help       ' accent -NoNewline
    Write-LunarText $(if ($Russian) {'Каталог команд'} else {'Command catalog'}) muted

    Write-LunarText '  lunar status     ' accent -NoNewline
    Write-LunarText $(if ($Russian) {'Состояние среды'} else {'Environment status'}) muted

    Write-LunarText '  lunar ecosystem  ' accent -NoNewline
    Write-LunarText $(if ($Russian) {'Экосистема Lunar'} else {'Lunar ecosystem'}) muted

    Write-LunarText '  lunar settings   ' accent -NoNewline
    Write-LunarText $(if ($Russian) {'Настройки'} else {'Settings'}) muted

    Write-Host ''
    Write-LunarText '  ------------------------------------------' gold
    Write-Host ''
}

function Show-LunarHelp {
    param([string]$Search = '')

    Write-Host ''
    Write-LunarText '  LUNAR / COMMANDS' accent
    Write-LunarText '  ------------------------------------------' gold

    foreach ($Item in Get-LunarCommandCatalog -Search $Search) {
        Write-LunarText (
            '  ' + $Item.Command.PadRight(23)
        ) accent -NoNewline

        Write-LunarText $Item.Description muted
    }

    Write-Host ''
}

function Show-LunarEcosystem {
    Write-Host ''
    Write-LunarText '  LUNAR / ECOSYSTEM' accent
    Write-LunarText '  ------------------------------------------' gold

    foreach ($Product in (Get-LunarEcosystem).products) {
        Write-LunarText ('  + ' + $Product.name) muted
    }

    Write-Host ''
}