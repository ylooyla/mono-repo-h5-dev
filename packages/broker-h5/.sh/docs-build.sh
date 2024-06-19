echo switch node version to 16
n 16

echo pwd
pwd

echo pnpm i
pnpm -v
pnpm install --no-frozen-lockfile

# echo docs:build by vitepress
# pnpm docs:build

# echo cp broker-h5 dist to /www/uat/webapp-mte-pages/
# cp -r packages/broker-h5/docs/.vitepress/broker-h5 /www/uat/webapp-mte-pages/