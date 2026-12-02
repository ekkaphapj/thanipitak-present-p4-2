# deploy ขึ้น Cloudflare Pages (สร้างโปรเจกต์ใหม่ thanipitak-motion)
param([string]$Project = 'thanipitak-motion')
$ErrorActionPreference = 'Stop'
$site = Join-Path $PSScriptRoot '..\site'
npx wrangler whoami
if ($LASTEXITCODE -ne 0) { npx wrangler login }
npx wrangler pages project create $Project --production-branch main
npx wrangler pages deploy $site --project-name $Project --branch main --commit-dirty=true
