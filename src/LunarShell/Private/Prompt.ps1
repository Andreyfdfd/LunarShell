function Enable-LunarPrompt {
    [CmdletBinding()]
    param()
    function global:prompt {
        $ok = $?
        $location = $ExecutionContext.SessionState.Path.CurrentLocation.Path
        $mark = if ($ok) { '✓' } else { '!' }
        if ($Host.UI.SupportsVirtualTerminal -and -not $env:NO_COLOR) {
            return "`e[38;2;255;223;0m☾ $mark`e[0m $location`n`e[38;2;255;223;0m❯`e[0m "
        }
        return "Lunar $mark $location`n> "
    }
}
