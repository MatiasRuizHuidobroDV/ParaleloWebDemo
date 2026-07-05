$ErrorActionPreference = 'Stop'
Set-Location 'Z:\Da Vinci\ULTIMO CUATRI CARAJO\JUEVES\ParaleloWebDemo'

$srcRoot = 'paraleloweb\src\porfolio'
$dstRoot = 'paraleloweb\public\portfolio_safe'

if (Test-Path $dstRoot) { Remove-Item $dstRoot -Recurse -Force }
New-Item -ItemType Directory -Path (Join-Path $dstRoot '3D') | Out-Null
New-Item -ItemType Directory -Path (Join-Path $dstRoot 'Grafico') | Out-Null
New-Item -ItemType Directory -Path (Join-Path $dstRoot 'Motion') | Out-Null

function SafeName([string]$name) {
  $name = $name.ToLowerInvariant()
  $name = $name -replace '\s+','-'
  $name = $name -replace '[^a-z0-9\.\-]',''
  return $name
}

Get-ChildItem (Join-Path $srcRoot '3D') -File | ForEach-Object {
  Copy-Item $_.FullName (Join-Path $dstRoot '3D' (SafeName $_.Name)) -Force
}
Get-ChildItem (Join-Path $srcRoot 'Gráfico') -File | ForEach-Object {
  Copy-Item $_.FullName (Join-Path $dstRoot 'Grafico' (SafeName $_.Name)) -Force
}
Get-ChildItem (Join-Path $srcRoot 'Motion') -File | ForEach-Object {
  Copy-Item $_.FullName (Join-Path $dstRoot 'Motion' (SafeName $_.Name)) -Force
}

if (Test-Path 'paraleloweb\public\portfolio') { Remove-Item 'paraleloweb\public\portfolio' -Recurse -Force }
Move-Item $dstRoot 'paraleloweb\public\portfolio'
Write-Host 'safe portfolio applied'
