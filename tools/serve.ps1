# Shows NPHopper in the browser on this computer. Uses only what Windows already has. Started by start-windows.bat.
param([int]$Port = 8064, [switch]$NoBrowser)
$root = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..')).TrimEnd('\', '/')
$url = "http://localhost:$Port/"
$types = @{ '.html'='text/html; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.js'='text/javascript; charset=utf-8'; '.json'='application/json'; '.webmanifest'='application/manifest+json'; '.webp'='image/webp'; '.png'='image/png'; '.woff2'='font/woff2'; '.md'='text/plain; charset=utf-8'; '.txt'='text/plain; charset=utf-8' }
$server = New-Object System.Net.HttpListener
$server.Prefixes.Add($url)
try { $server.Start() } catch {
  $mine = $false
  try { $mine = (New-Object System.Net.WebClient).DownloadString($url + 'manifest.webmanifest') -match 'NPHopper' } catch {}
  if ($mine) { Write-Host "NPHopper is already running at $url"; if (-not $NoBrowser) { Start-Process $url }; exit 0 }
  Write-Host "Another program on this computer is using $url, so NPHopper could not start. Close that program and try again."; exit 1
}
Write-Host ''
Write-Host "  NPHopper is running at $url"
Write-Host '  Leave this window open while you use it. Close it to stop.'
Write-Host ''
if (-not $NoBrowser) { Start-Process $url }
while ($server.IsListening) {
  $context = $server.GetContext(); $reply = $context.Response
  try {
    $path = [Uri]::UnescapeDataString($context.Request.Url.AbsolutePath).TrimStart('/')
    if ($path -eq '' -or $path.EndsWith('/')) { $path += 'index.html' }
    $file = [IO.Path]::GetFullPath((Join-Path $root $path)); $reply.Headers['Cache-Control'] = 'no-cache'
    if ($file.StartsWith($root + [IO.Path]::DirectorySeparatorChar) -and [IO.File]::Exists($file)) {
      $type = $types[[IO.Path]::GetExtension($file).ToLower()]; if (-not $type) { $type = 'application/octet-stream' }
      $bytes = [IO.File]::ReadAllBytes($file); $reply.ContentType = $type; $reply.ContentLength64 = $bytes.Length
      if ($context.Request.HttpMethod -ne 'HEAD') { $reply.OutputStream.Write($bytes, 0, $bytes.Length) }
    } else { $reply.StatusCode = 404 }
  } catch {} finally { try { $reply.Close() } catch {} }
}
