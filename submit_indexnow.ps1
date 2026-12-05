Invoke-RestMethod -Method Post -Uri "https://api.indexnow.org/indexnow" -ContentType "application/json; charset=utf-8" -Body (Get-Content "$PSScriptRoot\indexnow_payload.json" -Raw)
