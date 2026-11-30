# Importe les modules e-learning (zip SCORM ou HTML) dans le site, sans modifier leur contenu.
# Chaque zip est décompressé dans public/modules/<slug>/ ; si le zip contient un seul dossier racine, son contenu est remonté.
# Le script affiche, pour chaque module, l'adresse de lancement et le poids, à reporter dans src/_data/realisations.js.
#
# Utilisation (dans le dossier site) :  powershell -ExecutionPolicy Bypass -File scripts\importer-modules.ps1
# Pour ajouter un module plus tard : ajouter une ligne dans $modules, relancer le script.

param([string]$Source = "C:\Users\abdel\Documents\Portfolio\réalisations")
Add-Type -AssemblyName System.IO.Compression.FileSystem
$site = Split-Path $PSScriptRoot -Parent
$dest = Join-Path $site "public\modules"
New-Item -ItemType Directory -Force $dest | Out-Null

# slug (adresse, sans accent ni espace)  =  fichier zip (chemin relatif au dossier source)
$modules = [ordered]@{
  'rs7311-c1-l1-1'          = 'C1-L1.1 - Diapos.zip'
  'rs7311-c1-l1-2'          = 'C1-L1.2 - Diapos.zip'
  'rs7311-c4-l4-1'          = 'C4-L4.1 - Diapos.zip'
  'rs7311-c5-l5-1'          = 'C5-L5.1 - Diapos.zip'
  'dpe-intro-m01'           = 'M01 - Introduction au DPE.zip'
  'dpe-mention-m01'         = 'M01 - Les fondamentaux du DPE avec mention.zip'
  'dpe-mention-m02'         = 'M02 - Les textes réglementaires du DPE avec mention.zip'
  'carrez-m01-l04'          = 'M01 - Le cadre du mesurage\IMB-BAT-02_M01-L04_Les-surfaces-de-l-immobilier_SCORM2004.zip'
  'carrez-m05-l03'          = 'M05 - Mesurage sur le terrain\IMB-BAT-02_M05-L03_Le-croquis-cote_SCORM2004.zip'
  'carrez-m05-l04'          = 'M05 - Mesurage sur le terrain\IMB-BAT-02_M05-L04_Calculer-les-surfaces_SCORM2004.zip'
  'carrez-m05-l05'          = 'M05 - Mesurage sur le terrain\IMB-BAT-02_M05-L05_Mesurer-un-appartement-complet_SCORM2004.zip'
  # CREP mis de côté (verrou « non diffusable » dans les modules) : 'crep-m01'                = 'IMB-DIAG-01-FI_M01_Le-metier-de-diagnostiqueur-plomb_HTML.zip'
  # CREP mis de côté (verrou « non diffusable » dans les modules) : 'crep-m03'                = 'IMB-DIAG-01-FI_M03_Le-plomb-ses-composes-et-son-histoire_HTML.zip'
  # CREP mis de côté (verrou « non diffusable » dans les modules) : 'crep-m04'                = 'IMB-DIAG-01-FI_M04_Le-plomb-et-la-sante_HTML.zip'
  # CREP mis de côté (verrou « non diffusable » dans les modules) : 'crep-m05'                = 'IMB-DIAG-01-FI_M05_Le-cadre-reglementaire_HTML.zip'
  'vip-m03'                 = 'module_3___les_gestes_qui_font_la_diff_rence__fr_scorm12_with_assets.zip'
  'cinema-parcours'         = 'le_parcours_du_spectateur___accueillir_tous_les_pu_fr_html_package.zip'
  'qualiopi-m03'            = 'Module 2 RNQ et Qualiopi.zip'
  'qualiopi-m04'            = 'Module 3 obtenir Qualiopi.zip'
  'webmarketing-m02'        = 'concevoir_la_strat_gie_webmarketing_fr_scorm2004_with_assets.zip'
  'webmarketing-m03'        = 'd_finir_les_objectifs_webmarketing_de_l_entreprise_fr_scorm2004_with_assets.zip'
}

$LIMITE = 25MB
foreach ($slug in $modules.Keys) {
  $zipPath = Join-Path $Source $modules[$slug]
  if (-not (Test-Path $zipPath)) { Write-Warning "$slug : fichier introuvable ($zipPath)"; continue }
  $cible = Join-Path $dest $slug
  if (Test-Path $cible) { Remove-Item -Recurse -Force $cible }
  $zip = [IO.Compression.ZipFile]::OpenRead($zipPath)
  $racines = @($zip.Entries | ForEach-Object { ($_.FullName -split '/')[0] } | Select-Object -Unique)
  $prefixe = ''
  if ($racines.Count -eq 1 -and ($zip.Entries | Where-Object { $_.FullName -notmatch '/' }).Count -eq 0) { $prefixe = $racines[0] + '/' }
  $trop = @()
  foreach ($e in $zip.Entries) {
    if ($e.FullName.EndsWith('/')) { continue }
    $rel = $e.FullName.Substring($prefixe.Length)
    $out = Join-Path $cible ($rel -replace '/', '\')
    New-Item -ItemType Directory -Force (Split-Path $out -Parent) | Out-Null
    [IO.Compression.ZipFileExtensions]::ExtractToFile($e, $out, $true)
    if ($e.Length -gt $LIMITE) { $trop += $rel }
  }
  $zip.Dispose()
  # Page de lancement : manifeste SCORM, sinon « Ouvrir le module.html », sinon index.html le plus haut
  $lancement = $null
  $man = Join-Path $cible 'imsmanifest.xml'
  if (Test-Path $man) { $m = [regex]::Match((Get-Content $man -Raw), '<resource[^>]*href="([^"]+)"'); if ($m.Success) { $lancement = $m.Groups[1].Value } }
  if (-not $lancement -and (Test-Path (Join-Path $cible 'Ouvrir le module.html'))) { $lancement = 'Ouvrir le module.html' }
  if (-not $lancement) { $idx = Get-ChildItem $cible -Recurse -Filter index.html | Sort-Object { $_.FullName.Length } | Select-Object -First 1; if ($idx) { $lancement = $idx.FullName.Substring($cible.Length + 1) -replace '\\', '/' } }
  $fichiers = Get-ChildItem $cible -Recurse -File
  $mo = ($fichiers | Measure-Object Length -Sum).Sum / 1MB
  $url = '/modules/' + $slug + '/' + ((($lancement -split '/') | ForEach-Object { [uri]::EscapeDataString($_) }) -join '/')
  "{0,-18} {1,6:N1} Mo  {2,5} fichiers  {3}" -f $slug, $mo, $fichiers.Count, $url
  if ($trop) { Write-Warning "$slug : fichier(s) de plus de 25 Mo, refusés par Cloudflare Pages : $($trop -join ', ')" }
}
$tous = Get-ChildItem $dest -Recurse -File
"TOTAL : {0} fichiers, {1:N0} Mo" -f $tous.Count, (($tous | Measure-Object Length -Sum).Sum / 1MB)
