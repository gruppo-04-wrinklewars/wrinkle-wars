# Wrinkle Wars - Windows PowerShell 5.1 compatible launcher.
[CmdletBinding()]
param()
$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
if (-not (Test-Path -LiteralPath (Join-Path $root 'docker-compose.yml') -PathType Leaf)) {
    throw 'Copia questo script nella cartella principale di Wrinkle Wars, accanto a docker-compose.yml.'
}
$links = @(
    @{ Name = '1. Gioco'; Url = 'http://localhost:5173' },
    @{ Name = '2. Swagger'; Url = 'http://localhost:8080/swagger-ui.html' },
    @{ Name = '3. Mailpit'; Url = 'http://localhost:8025' },
    @{ Name = '4. Accesso Backoffice'; Url = 'http://localhost:5173/backoffice' }
)
Push-Location -LiteralPath $root
try {
    Write-Host 'Avvio Wrinkle Wars...' -ForegroundColor Cyan
    & docker compose up -d --build
    if ($LASTEXITCODE -ne 0) { throw "Docker Compose ha restituito il codice $LASTEXITCODE. Controlla i log." }
    Write-Host 'Verifica disponibilita HTTP dei servizi...' -ForegroundColor Cyan
    $pending = @($links)
    $deadline = (Get-Date).AddSeconds(120)
    do {
        $remaining = @()
        foreach ($link in $pending) {
            try {
                $response = Invoke-WebRequest -Uri $link.Url -UseBasicParsing -TimeoutSec 3 -ErrorAction Stop
                if ($response.StatusCode -lt 200 -or $response.StatusCode -ge 400) { $remaining += $link }
            } catch { $remaining += $link }
        }
        $pending = @($remaining)
        if ($pending.Count -eq 0 -or (Get-Date) -ge $deadline) { break }
        Start-Sleep -Seconds 2
    } while ($true)
    Write-Host ''
    Write-Host '============================================================' -ForegroundColor DarkGray
    if ($pending.Count -eq 0) {
        Write-Host 'WRINKLE WARS - SERVIZI ATTIVI' -ForegroundColor Green
    } else {
        Write-Host 'WRINKLE WARS - ALCUNI SERVIZI NON ANCORA RAGGIUNGIBILI' -ForegroundColor Yellow
    }
    Write-Host '============================================================' -ForegroundColor DarkGray
    foreach ($link in $links) {
        Write-Host $link.Name -ForegroundColor White
        Write-Host ('   ' + $link.Url) -ForegroundColor Cyan
        if (@($pending | ForEach-Object { $_.Url }) -contains $link.Url) { Write-Host '   [HTTP non ancora disponibile]' -ForegroundColor Yellow }
        Write-Host ''
    }
    Write-Host '============================================================' -ForegroundColor DarkGray
    if ($pending.Count -gt 0) {
        Write-Warning 'Controlla lo stato con docker compose ps e i log con docker compose logs --tail=100. I container non sono stati fermati.'
    }
} finally {
    Pop-Location
}
