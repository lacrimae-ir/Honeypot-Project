<#
.SYNOPSIS
    Global Honeypot Network - Quick Attack Hit Script for PowerShell
.DESCRIPTION
    Sends simulated attack events to the Honeypot Telemetry API at http://localhost:3000/api/telemetry.
.PARAMETER Count
    Number of attacks to send (default: 1)
.PARAMETER Stream
    Continuously send attacks every 1 second
.PARAMETER Burst
    Send a burst of N attacks at once
.PARAMETER Reset
    Reset the telemetry baseline
.EXAMPLE
    .\scripts\hit_attack.ps1
    .\scripts\hit_attack.ps1 -Count 5
    .\scripts\hit_attack.ps1 -Burst 10
    .\scripts\hit_attack.ps1 -Stream
    .\scripts\hit_attack.ps1 -Reset
#>

param(
    [int]$Count = 1,
    [switch]$Stream,
    [int]$Burst = 0,
    [switch]$Reset,
    [string]$Uri = "http://localhost:3000/api/telemetry"
)

Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "  🛡️ GLOBAL HONEYPOT NETWORK - POWERSHELL ATTACK HITTER" -ForegroundColor Cyan
Write-Host "  Target API: $Uri" -ForegroundColor DarkGray
Write-Host "==========================================================" -ForegroundColor Cyan

if ($Reset) {
    Write-Host "`n[RESET] Sending reset request..." -ForegroundColor Yellow
    try {
        $res = Invoke-RestMethod -Uri $Uri -Method Delete
        Write-Host "[SUCCESS] Telemetry store reset to initial state!" -ForegroundColor Green
    } catch {
        Write-Host "[ERROR] Failed to reset: $_" -ForegroundColor Red
    }
    exit
}

if ($Burst -gt 0) {
    Write-Host "`n[BURST] Sending batch of $Burst attacks to $Uri/simulate..." -ForegroundColor Yellow
    try {
        $body = @{ count = $Burst } | ConvertTo-Json
        $res = Invoke-RestMethod -Uri "$Uri/simulate" -Method Post -ContentType "application/json" -Body $body
        Write-Host "[SUCCESS] Ingested $($res.attacksCount) attacks!" -ForegroundColor Green
        Write-Host "          Total Ingested Events : $($res.snapshot.totalEvents)" -ForegroundColor White
        Write-Host "          Live Hit Session Count: $($res.snapshot.hitCount)" -ForegroundColor Cyan
    } catch {
        Write-Host "[ERROR] Request failed: $_" -ForegroundColor Red
    }
    exit
}

function Send-SingleHit {
    param([int]$index, [int]$total)
    try {
        $res = Invoke-RestMethod -Uri $Uri -Method Post -ContentType "application/json" -Body "{}"
        $atk = $res.attack
        $snap = $res.snapshot
        Write-Host "[$($atk.time)] HIT #$($snap.hitCount) [$($atk.id)] Severity: $($atk.severity) | Target: $($atk.targetNode) | Source: $($atk.sourceIp) ($($atk.countryCode)) | $($atk.cveOrType)" -ForegroundColor Green
    } catch {
        Write-Host "[ERROR] Could not send hit: $_" -ForegroundColor Red
    }
}

if ($Stream) {
    Write-Host "`n[STREAM] Streaming attacks every 1.2s. Press Ctrl+C to terminate..." -ForegroundColor Yellow
    $n = 0
    try {
        while ($true) {
            $n++
            Send-SingleHit -index $n -total 0
            Start-Sleep -Milliseconds 1200
        }
    } catch {
        Write-Host "`n[STREAM] Terminated by user." -ForegroundColor Yellow
    }
    exit
}

Write-Host "`n[SENDING] Dispatching $Count attack hit(s)..." -ForegroundColor Yellow
for ($i = 1; $i -le $Count; $i++) {
    Send-SingleHit -index $i -total $Count
    if ($i -lt $Count) {
        Start-Sleep -Milliseconds 800
    }
}

Write-Host "`n[COMPLETE] Done! Check the Dashboard UI at http://localhost:3000 to see the live updates." -ForegroundColor Cyan
