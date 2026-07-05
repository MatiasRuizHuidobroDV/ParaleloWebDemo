$ErrorActionPreference = 'Stop'
$root = 'paraleloweb/public/portfolio'
$src3D = Join-Path $root '3D'
$srcGraf = Join-Path $root 'Grafico'
$srcMot = Join-Path $root 'Motion'
$dest = Join-Path $root '_safe'

if (Test-Path $dest) { Remove-Item $dest -Recurse -Force }
New-Item -ItemType Directory -Path (Join-Path $dest '3D') | Out-Null
New-Item -ItemType Directory -Path (Join-Path $dest 'grafico') | Out-Null
New-Item -ItemType Directory -Path (Join-Path $dest 'motion') | Out-Null

function SanitizeName([string]$name) {
  $name = $name.ToLowerInvariant()
  $name = $name -replace '\s+','-'
  $name = $name -replace '[^a-z0-9\.\-]',''
  return $name
}

Get-ChildItem $src3D -File | ForEach-Object {
  $out = Join-Path $dest '3D'
  $out = Join-Path $out (SanitizeName $_.Name)
  Copy-Item $_.FullName $out -Force
}
Get-ChildItem $srcGraf -File | ForEach-Object {
  $out = Join-Path $dest 'grafico'
  $out = Join-Path $out (SanitizeName $_.Name)
  Copy-Item $_.FullName $out -Force
}
Get-ChildItem $srcMot -File | ForEach-Object {
  $out = Join-Path $dest 'motion'
  $out = Join-Path $out (SanitizeName $_.Name)
  Copy-Item $_.FullName $out -Force
}

if (Test-Path $root) { Remove-Item $root -Recurse -Force }
Rename-Item $dest 'portfolio'
Write-Host 'sanitized portfolio copied'
