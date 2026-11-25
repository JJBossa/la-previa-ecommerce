param(
    [Parameter(Mandatory)][string]$Destino,
    [Parameter(Mandatory)][string]$Resultados,
    [string]$Registros,
    [string]$CommitAplicacion = 'HEAD',
    [switch]$BorradorLocal
)

$ErrorActionPreference = 'Stop'
$repo = (Resolve-Path (Join-Path $PSScriptRoot '../..')).Path
$resultados = (Resolve-Path -LiteralPath $Resultados).Path
if ($Registros) { $Registros = (Resolve-Path -LiteralPath $Registros).Path }
$destino = [IO.Path]::GetFullPath($Destino)
if (Test-Path -LiteralPath $destino) { throw 'El destino debe ser una carpeta nueva.' }

$revision = git -C $repo rev-parse HEAD
if ($LASTEXITCODE -ne 0) { throw 'No se pudo identificar HEAD.' }
$base = git -C $repo rev-parse --verify "$CommitAplicacion^{commit}"
if ($LASTEXITCODE -ne 0) { throw 'El commit de aplicación indicado no existe.' }
git -C $repo diff --quiet $base $revision -- src public ml index.html package.json package-lock.json vite.config.ts tsconfig.json
if ($LASTEXITCODE -ne 0) { throw 'La aplicación difiere de la versión asociada a las capturas.' }

$buckets = [ordered]@{
    '01-paleta-contrastes' = @{ Docs = @('docs/validacion/neuromarketing.md'); Screens = @('portada.png','encabezado.png','pie.png') }
    '02-prueba-ab' = @{ Docs = @('docs/validacion/prueba-ab.md'); Screens = @('portada-A.png','portada-B.png') }
    '03-validacion-funcional' = @{ Docs = @('docs/entrega/preparar-sesiones.md','docs/validacion/guia-de-sesion.md'); Screens = @('catalogo.png','ficha.png','carrito.png','checkout.png','checkout-validacion.png','confirmacion.png','pedido-recuperado.png') }
    '04-cuestionario-respuestas' = @{ Docs = @('docs/validacion/cuestionario-tam-utaut.md'); Screens = @() }
    '05-promedios-tam-utaut' = @{ Docs = @('docs/validacion/resultados-tam-utaut.xlsx'); Screens = @() }
    '06-correcciones' = @{ Docs = @('docs/validacion/correcciones.md'); Screens = @() }
    '07-modelos-ia' = @{ Docs = @('ml/README.md','ml/data/preferences.csv','ml/artifacts/evaluation.json','src/data/recommendations.json'); Screens = @('perfil-inicial.png','perfil-alternativo.png','relacionados.png') }
    '08-pruebas-tecnicas' = @{ Docs = @('docs/entrega/verificacion-tecnica.md','docs/trazabilidad.md'); Screens = @('campana-a.png','campana-b.png','ayuda.png','consulta-registrada.png','entrega.png','politicas.png') }
    '09-bitacora-ia' = @{ Docs = @('docs/bitacora-ia.md'); Screens = @() }
    '10-fuentes' = @{ Docs = @('docs/entrega/fuentes.md','docs/arquitectura.md','docs/operacion-comercial.md','docs/marketing.md'); Screens = @() }
}

$captures = Get-ChildItem -LiteralPath $resultados -Recurse -File -Filter '*.png'
foreach ($name in $buckets.Keys) {
    foreach ($width in @('movil-390', 'escritorio-1366')) {
        foreach ($screen in $buckets[$name].Screens) {
            $matches = @($captures | Where-Object { $_.Name -eq $screen -and $_.Directory.Name.EndsWith($width) })
            if ($matches.Length -ne 1) { throw "Se requiere una captura $screen para $width." }
        }
    }
}

New-Item -ItemType Directory -Path $destino | Out-Null
$tar = Join-Path $destino 'fuente-temporal.tar'
git -C $repo archive --format=tar --output=$tar $revision
if ($LASTEXITCODE -ne 0) { throw 'No se pudo exportar el código versionado.' }
tar -xf $tar -C $destino
if ($LASTEXITCODE -ne 0) { throw 'No se pudo extraer el código versionado.' }
Remove-Item -LiteralPath $tar

if ($BorradorLocal) {
    $files = @('README.md','docs/bitacora-ia.md','docs/trazabilidad.md','tests/checkout.spec.ts','tests/recommendations.spec.ts')
    foreach ($file in $files) {
        Copy-Item -LiteralPath (Join-Path $repo $file) -Destination (Join-Path $destino $file)
    }
    Copy-Item -LiteralPath $PSScriptRoot -Destination (Join-Path $destino 'docs') -Recurse -Force
}

$leeme = Get-Content -LiteralPath (Join-Path $destino 'docs/entrega/LEEME.md') -Encoding utf8 -Raw
$leeme.Replace('(../../', '(').Replace('(../trazabilidad.md)', '(docs/trazabilidad.md)').Replace('(preparar-sesiones.md)', '(docs/entrega/preparar-sesiones.md)') |
    Set-Content -LiteralPath (Join-Path $destino 'LEEME.md') -Encoding utf8
$evidence = Join-Path $destino 'EVIDENCIAS_ECOMMERCE_APELLIDOS'
New-Item -ItemType Directory -Path $evidence | Out-Null
$version = if ($BorradorLocal) { "$revision más los borradores locales de documentación y capturas de prueba." } else { $revision }
@("# Evidencias provisionales", "", "- Fuente incluida: $version", "- Aplicación de las capturas: $base",
  "", "- Evidencias técnicas: capturas, registros de ejecución, contrastes, modelos y recorridos simulados.",
  "- Instrumentos preparados: guiones, registros en blanco y plantilla de promedios.",
  "- Pendientes: observaciones de participantes, resultados A/B, respuestas TAM/UTAUT y dos correcciones derivadas.",
  "", "Consulta el [LEEME](../LEEME.md) para el contenido y las evidencias por completar.") |
    Set-Content -LiteralPath (Join-Path $evidence 'INDICE.md') -Encoding utf8

foreach ($name in $buckets.Keys) {
    $bucket = $buckets[$name]
    $folder = Join-Path $evidence $name
    New-Item -ItemType Directory -Path $folder | Out-Null
    $links = foreach ($doc in $bucket.Docs) { "- [$doc](../../$doc)" }
    @("# $name", "") + $links | Set-Content -LiteralPath (Join-Path $folder 'INDICE.md') -Encoding utf8
    foreach ($width in @('movil-390', 'escritorio-1366')) {
        foreach ($screen in $bucket.Screens) {
            $capture = $captures | Where-Object { $_.Name -eq $screen -and $_.Directory.Name.EndsWith($width) }
            Copy-Item -LiteralPath $capture.FullName -Destination (Join-Path $folder "$width-$screen")
        }
    }
}
if ($Registros) {
    foreach ($name in @('npm-ci.log','npm-test.log','python-test.log','pip-install.log','vite-dev.log')) {
        $log = Join-Path $Registros $name
        if (Test-Path -LiteralPath $log -PathType Leaf) {
            $content = Get-Content -LiteralPath $log -Encoding utf8 -Raw
            if ($env:USERPROFILE) {
                $content = $content -replace [regex]::Escape($env:USERPROFILE), '<perfil-local>'
            }
            $content | Set-Content -LiteralPath (Join-Path $evidence "08-pruebas-tecnicas/$name") -Encoding utf8
        }
    }
}
Write-Output $destino
