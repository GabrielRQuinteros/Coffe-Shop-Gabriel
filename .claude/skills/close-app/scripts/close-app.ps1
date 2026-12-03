# Closes every process this project may have left open. ASCII only (Windows PowerShell 5.1).
$root = (Resolve-Path (Join-Path $PSScriptRoot '..\..\..\..')).Path
Set-Location -LiteralPath $root
$closed = @()

# Servers started from this project's node_modules, whatever launched them.
function Get-AppProcess {
  $prefix = [regex]::Escape("$root\node_modules\")
  Get-CimInstance Win32_Process -Filter "Name='node.exe'" | Where-Object {
    $cmd = "$($_.CommandLine)" -replace '/', '\'
    $cmd -match $prefix -and (
      $cmd -match 'astro\.mjs"?\s+(dev|preview)\b(?!\s+(stop|status|logs))' -or
      $cmd -match 'playwright[\\].*cli\.js"?\s+(show-report\b|test\b.*\s--ui)'
    )
  }
}

$procs = @(Get-AppProcess)
$ports = @(4321)
foreach ($p in $procs) {
  $ports += @(Get-NetTCPConnection -State Listen -OwningProcess $p.ProcessId -ErrorAction SilentlyContinue).LocalPort
}
$ports = @($ports | Where-Object { $_ } | Select-Object -Unique)

# 1. playwright-cli browsers. Sessions can be shared between projects, so close only those showing this app.
if (Get-Command playwright-cli -ErrorAction SilentlyContinue) {
  $sessions = @(playwright-cli list | ForEach-Object { if ($_ -match '^- (.+):\s*$') { $Matches[1] } })
  foreach ($s in $sessions) {
    $tabs = "$(playwright-cli "-s=$s" tab-list)"
    if ($tabs -match "//(localhost|127\.0\.0\.1|\[::1\]):($($ports -join '|'))(/|\W|$)") {
      playwright-cli "-s=$s" close | Out-Null
      $closed += "playwright-cli browser '$s'"
    }
  }
}

# 2. Impeccable live server. Its own stop command also removes the injected script.
$impeccable = '.claude\skills\impeccable\scripts\impeccable.cmd'
$serverFile = '.impeccable\live\server.json'
if (Test-Path $impeccable) {
  if (Test-Path $serverFile) {
    & $impeccable live-server stop | Out-Null
    $closed += 'Impeccable live server'
  }
  if (Get-ChildItem src -Recurse -File | Select-String -SimpleMatch 'impeccable-live-start' -List) {
    & $impeccable live-inject --remove | Out-Null
    $closed += 'Impeccable injected script'
  }
}

# 3. Astro / Playwright servers, including their child processes.
foreach ($p in $procs) {
  if (Get-Process -Id $p.ProcessId -ErrorAction SilentlyContinue) {
    taskkill /PID $p.ProcessId /T /F | Out-Null
    $null = $p.CommandLine -match '(astro\.mjs|cli\.js)"?\s+(\S+)'
    $closed += "$($Matches[1] -replace 'astro\.mjs', 'astro' -replace 'cli\.js', 'playwright') $($Matches[2]) (pid $($p.ProcessId))"
  }
}
# Clears the lock file of a background dev server.
if (Test-Path 'node_modules\astro\bin\astro.mjs') { node node_modules\astro\bin\astro.mjs dev stop | Out-Null }

if ($closed) { $closed | ForEach-Object { "Closed: $_" } } else { 'Nothing was open.' }

Start-Sleep -Milliseconds 500
$left = @(Get-AppProcess | ForEach-Object { "pid $($_.ProcessId): $($_.CommandLine)" })
if (Test-Path $serverFile) { $left += 'Impeccable live server' }
if (Get-ChildItem src -Recurse -File | Select-String -SimpleMatch 'impeccable-live-start' -List) { $left += 'Impeccable script still in src' }
if ($left) { $left | ForEach-Object { "STILL OPEN: $_" }; exit 1 }
exit 0
