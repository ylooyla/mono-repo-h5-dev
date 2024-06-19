#! /bin/sh
# 报错自动退出
set -e

# 自动打版本tag方法
generateTag(){
    # 获取最高版本tag
    echo "generateTag begin"
    VERSION=$(git describe --abbrev=0 --tags)
    if [[ $VERSION == '' ]]
    then
        VERSION='v1.0.0'
    fi
    echo "Current Version: $VERSION"
    # v1.0.0 将.全部替换成空格 形成数组
    VERSION_BITS=(${VERSION//./ })

    # 版本tag自增+1
    MAJOR=${VERSION_BITS[0]}
    MINOR=${VERSION_BITS[1]}
    PATCH=${VERSION_BITS[2]}
    PATCH=$((PATCH+1))

    # 创建新tag
    NEW_TAG="$MAJOR.$MINOR.$PATCH"

    echo "Updating $VERSION to $NEW_TAG"
    # 本地打tag
    git tag $NEW_TAG
    git status
    echo "Tagged with $NEW_TAG"
    # 将tag推送到gitlab
    git push origin master --tags
    echo "Pushed tag $NEW_TAG"
}

# 进行git操作
echo pwd
pwd

git config --local user.email "web-public@usmarthk.com"
git config --local user.name "web-public"

echo docs build
sh ./packages/broker-h5/.sh/docs-build.sh

# echo switch node version to 16
# n 16

# echo pwd
# pwd

# echo pnpm i
# pnpm -v
# pnpm install --no-frozen-lockfile

echo build library
pnpm build

echo copy es to /home/gitlab-runner/builds/9c087466/0/MTE/web/broker-h5
cp -r packages/broker-h5/es /home/gitlab-runner/builds/9c087466/0/MTE/web/broker-h5

echo "git add begin"

echo "cd /home/gitlab-runner/builds/9c087466/0/MTE/web/broker-h5"
cd /home/gitlab-runner/builds/9c087466/0/MTE/web/broker-h5
git add -A .
# 判断本地文件是否有更改
if ! git diff-index --quiet HEAD; then
    echo "git commit begin"
    git commit -m "release new version"
fi

generateTag
