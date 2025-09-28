cd backend
if (-Not (Test-Path .env)) { Write-Host "Create backend\.env from .env.example and fill AWS values"; exit }
npm install
npm start
