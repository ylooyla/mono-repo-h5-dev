echo switch node version to 16
n 16.20.2

echo nodeversion
node -v

echo pwd
pwd

echo pnpm i
pnpm -v
pnpm install --registry=https://registry.npmmirror.com/ --no-frozen-lockfile

# echo docs:build by vitepress
# pnpm docs:build

echo cp broker-h5 dist to /www/dev/webapp-mte-pages/
# cp -r packages/broker-h5/docs/.vitepress/broker-h5 /www/dev/webapp-mte-pages/
