$p = 'paraleloweb/src/constants.ts'
$content = Get-Content $p -Raw

$content = $content -replace '/portfolio/3D/Piano New.mp4', '/portfolio/3D/piano-new.mp4'
$content = $content -replace '/portfolio/3D/RenderCañon3.mp4', '/portfolio/3D/render-cañon3.mp4'
$content = $content -replace '/portfolio/3D/RenderK9-2.mp4', '/portfolio/3D/renderk9-2.mp4'
$content = $content -replace '/portfolio/3D/Robotio New.mp4', '/portfolio/3D/robotio-new.mp4'
$content = $content -replace '/portfolio/3D/video carrito 3d.mp4', '/portfolio/3D/video-carrito-3d.mp4'
$content = $content -replace '/portfolio/3D/video patineta 3d.mp4', '/portfolio/3D/video-patineta-3d.mp4'

$content = $content -replace '/portfolio/Gráfico/', '/portfolio/Grafico/'
$content = $content -replace '/portfolio/Gráfico/', '/portfolio/Grafico/'
$content = $content -replace '/portfolio/Gráfico/', '/portfolio/Grafico/'

$content = $content -replace '/portfolio/Motion/Desarollo Multimedial-Varela Andrés-Tarea 2.mp4', '/portfolio/Motion/desarrollo-multimedial-varela-andres-tarea-2.mp4'
$content = $content -replace '/portfolio/Motion/Infografía animada.mp4', '/portfolio/Motion/infografia-animada.mp4'
$content = $content -replace '/portfolio/Motion/INTRO YT SIN SONIDO.mp4', '/portfolio/Motion/intro-yt-sin-sonido.mp4'
$content = $content -replace '/portfolio/Motion/López_Micaela_P1_Export.mp4', '/portfolio/Motion/lopez-micaela-p1-export.mp4'
$content = $content -replace '/portfolio/Motion/papas crunch.mp4', '/portfolio/Motion/papas-crunch.mp4'
$content = $content -replace '/portfolio/Motion/video 4.mp4', '/portfolio/Motion/video-4.mp4'
$content = $content -replace '/portfolio/Motion/video botellas.mp4', '/portfolio/Motion/video-botellas.mp4'
$content = $content -replace '/portfolio/Motion/WandersailCycles.mp4', '/portfolio/Motion/wandersailcycles.mp4'

Set-Content $p $content
Write-Host 'constants.ts updated to safe paths'
