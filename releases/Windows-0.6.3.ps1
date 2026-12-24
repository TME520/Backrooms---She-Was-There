$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
$name = 'Backrooms-0.6.3-Windows-x64.zip'
$tmp = Join-Path $PSScriptRoot ([IO.Path]::GetRandomFileName())
try {
    $output = [IO.File]::Create($tmp)
    try {
        Get-ChildItem -File -Filter "$name.???" | Sort-Object Name | ForEach-Object {
            $part = $_.OpenRead()
            try { $part.CopyTo($output) } finally { $part.Dispose() }
        }
    } finally { $output.Dispose() }
    $expected = (Get-Content SHA256SUMS-0.6.3 | Where-Object { $_.EndsWith($name) }).Split(' ')[0]
    if ((Get-FileHash $tmp -Algorithm SHA256).Hash -ne $expected) { throw 'Archive incomplete ou corrompue' }
    Move-Item -LiteralPath $tmp -Destination $name -Force
    Write-Output $name
} finally { if (Test-Path $tmp) { Remove-Item -LiteralPath $tmp } }
