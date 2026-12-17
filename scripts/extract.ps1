param([string]$Zip = ".\portfolio.zip")
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem
$files = @'
portfolio/bhk-web-screenshots/04-web-home-hero.png bhk/04-web-home-hero.png
portfolio/bhk-web-screenshots/07-web-city-hyderabad.png bhk/07-web-city-hyderabad.png
portfolio/bhk-admin-screenshots/02-dashboard.png bhk/02-dashboard.png
portfolio/bhk-admin-screenshots/03-properties-list.png bhk/03-properties-list.png
portfolio/bhk-admin-screenshots/07-custom-fields.png bhk/07-custom-fields.png
portfolio/beauty-platform/02-beauty-dashboard.png beauty/02-beauty-dashboard.png
portfolio/beauty-platform/08-beauty-revenue-analytics.png beauty/08-beauty-revenue-analytics.png
portfolio/beauty-platform/12-platform-dashboard.png beauty/12-platform-dashboard.png
portfolio/ap-messenger-admin/02-dashboard.png ap-messenger/02-dashboard.png
portfolio/ap-messenger-website/01-home-telugu.png ap-messenger/01-home-telugu.png
portfolio/ap-messenger-website/05-article-detail.png ap-messenger/05-article-detail.png
portfolio/ap-messenger-admin/06-notifications.png ap-messenger/06-notifications.png
portfolio/myvilej-screenshots/02-dashboard.png myvilej/02-dashboard.png
portfolio/myvilej-screenshots/02b-dashboard-insights.png myvilej/02b-dashboard-insights.png
portfolio/myvilej-screenshots/04-categories.png myvilej/04-categories.png
portfolio/myvilej-screenshots/12-notifications.png myvilej/12-notifications.png
portfolio/myvilej-screenshots/13-payment-reports.png myvilej/13-payment-reports.png
'@
$archive = [IO.Compression.ZipFile]::OpenRead((Resolve-Path $Zip).Path)
try {
  foreach ($line in $files.Split([char]10)) {
    $source, $dest = $line.Trim().Split(' ')
    $entry = $archive.GetEntry($source)
    if (!$entry) { throw "Missing $source" }
    $target = Join-Path $PSScriptRoot "../public/images/$dest"
    [IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($target)) | Out-Null
    [IO.Compression.ZipFileExtensions]::ExtractToFile($entry,$target,$true)
  }
} finally { $archive.Dispose() }
