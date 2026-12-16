function Get-LunarConfiguration {
    [CmdletBinding()]
    param([string]$Path = (Join-Path ([Environment]::GetFolderPath('LocalApplicationData')) 'LunarShell/settings.json'))
    $settings = [ordered]@{ language = 'ru'; color = $true; animations = $false; startup = 'minimal' }
    if (Test-Path -LiteralPath $Path -PathType Leaf) {
        $raw = Get-Content -LiteralPath $Path -Raw -ErrorAction Stop | ConvertFrom-Json -AsHashtable -ErrorAction Stop
        if ($raw -isnot [System.Collections.IDictionary]) { throw 'Settings must be a JSON object.' }
        foreach ($key in @($settings.Keys)) {
            if ($raw.Contains($key)) {
                $value = $raw[$key]
                if ($key -in @('color','animations') -and $value -isnot [bool]) { throw "Invalid setting: $key" }
                if ($key -eq 'language' -and $value -notin @('ru','en')) { throw 'Invalid language' }
                if ($key -eq 'startup' -and $value -notin @('minimal','silent')) { throw 'Invalid startup mode' }
                $settings[$key] = $value
            }
        }
    }
    [pscustomobject]$settings
}
