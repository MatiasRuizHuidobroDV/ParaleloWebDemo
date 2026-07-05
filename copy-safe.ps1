$ErrorActionPreference = 'Stop'
$root = 'paraleloweb/public/portfolio'
$dest = 'paraleloweb/public/_safe2'

if (Test-Path $dest) { Remove-Item $dest -Recurse -Force }
New-Item -ItemType Directory -Path (Join-Path $dest '3D') | Out-Null
New-Item -ItemType Directory -Path (Join-Path $dest 'Grafico') | Out-Null
New-Item -ItemType Directory -Path (Join-Path $dest 'Motion') | Out-Null

$map = @{
  '3D\Piano New.mp4' = '3D/piano-new.mp4'
  '3D\RenderCañon3.mp4' = '3D/render-cañon3.mp4'
  '3D\RenderK9-2.mp4' = '3D/renderk9-2.mp4'
  '3D\Robotio New.mp4' = '3D/robotio-new.mp4'
  '3D\video carrito 3d.mp4' = '3D/video-carrito-3d.mp4'
  '3D\video patineta 3d.mp4' = '3D/video-patineta-3d.mp4'
  'Grafico\Afiche FINAL.jpg' = 'Grafico/afiche-final.jpg'
  'Grafico\IlustracionDigitalTP2-AndrésVarela_Mesa de trabajo 1.jpg' = 'Grafico/ilustracion-digital-tp2-andresvarela-mesa-de-trabajo-1.jpg'
  'Grafico\los increibles poster.jpg' = 'Grafico/los-increibles-poster.jpg'
  'Grafico\López micaela - copia.jpg' = 'Grafico/lopez-micaela-copia.jpg'
  'Grafico\Parcial 1 - Lopez Micaela Aylen- 2.jpg' = 'Grafico/parcial-1-lopez-micaela-aylen-2.jpg'
  'Grafico\PSD FINAL POSTER ABAD PIEIGA 2.jpg' = 'Grafico/psd-final-poster-abad-piega-2.jpg'
  'Grafico\T1 ILUSTRACION DIGITAL JPG.jpg' = 'Grafico/t1-ilustracion-digital.jpg'
  'Grafico\TP 1 - Andrés Varela alta-01.jpg' = 'Grafico/tp1-andres-varela-alta-01.jpg'
  'Grafico\TP1 ABAD PIEIGA - TRATAMIENTO DIGITAL DE LA IMAGEN II JPG.jpg' = 'Grafico/tp1-abad-piega-tratamiento-digital-imagen-ii.jpg'
  'Grafico\TP2 final-Varela-Andrés.jpg' = 'Grafico/tp2-final-varela-andres.jpg'
  'Grafico\tp3.jpeg' = 'Grafico/tp3.jpeg'
  'Grafico\tp4.jpeg' = 'Grafico/tp4.jpeg'
  'Grafico\tp5.jpeg' = 'Grafico/tp5.jpeg'
  'Grafico\Trabajo practico N1 - Lopez Micaela.jpg' = 'Grafico/trabajo-practico-n1-lopez-micaela.jpg'
  'Grafico\Varela_Andrés_tratamiento_FINAL.jpg' = 'Grafico/varela-andres-tratamiento-final.jpg'
  'Motion\Desarollo Multimedial-Varela Andrés-Tarea 2.mp4' = 'Motion/desarrollo-multimedial-varela-andres-tarea-2.mp4'
  'Motion\Infografía animada.mp4' = 'Motion/infografia-animada.mp4'
  'Motion\INTRO YT SIN SONIDO.mp4' = 'Motion/intro-yt-sin-sonido.mp4'
  'Motion\López_Micaela_P1_Export.mp4' = 'Motion/lopez-micaela-p1-export.mp4'
  'Motion\papas crunch.mp4' = 'Motion/papas-crunch.mp4'
  'Motion\video 4.mp4' = 'Motion/video-4.mp4'
  'Motion\video botellas.mp4' = 'Motion/video-botellas.mp4'
  'Motion\WandersailCycles.mp4' = 'Motion/wandersailcycles.mp4'
}

foreach ($k in $map.Keys) {
  $src = Join-Path $root $k
  $dst = Join-Path $dest $map[$k]
  if (Test-Path $src) {
    Copy-Item $src $dst -Force
  }
}

Remove-Item $root -Recurse -Force
Rename-Item $dest 'portfolio'
Write-Host 'safe copy done'
