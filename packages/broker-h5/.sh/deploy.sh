#! /bin/sh
# 报错自动退出
set -e

# 自动打版本tag方法
generateTag(){
    # 确保在git仓库中运行
    if ! git rev-parse --is-inside-work-tree > /dev/null 2>&1; then
        echo "Not inside a git repository. Exiting..."
        exit 1
    fi

    # 获取最高版本tag
    echo "generateTag begin"
    VERSION=$(git describe --abbrev=0 --tags 2>/dev/null)
    if [[ -z "$VERSION" ]]
    then
        VERSION='v1.0.0'
    fi
    echo "Current Version: $VERSION"

    # 去掉版本号的前缀 'v'
    VERSION=${VERSION#v}

    # 将.全部替换成空格 形成数组
    VERSION_BITS=(${VERSION//./ })

    # 版本tag自增+1
    MAJOR=${VERSION_BITS[0]}
    MINOR=${VERSION_BITS[1]}
    PATCH=${VERSION_BITS[2]}

    # 定义版本递增逻辑
    if (( PATCH >= 9 )); then
        PATCH=0
        if (( MINOR >= 9 )); then
            MINOR=0
            MAJOR=$((MAJOR + 1))
        else
            MINOR=$((MINOR + 1))
        fi
    else
        PATCH=$((PATCH + 1))
    fi

    # 创建新tag
    NEW_TAG="v$MAJOR.$MINOR.$PATCH"

    echo "Updating $VERSION to $NEW_TAG"

    # 检查标签是否存在并删除
    if git rev-parse "$NEW_TAG" >/dev/null 2>&1; then
        echo "Tag $NEW_TAG already exists. Deleting it..."
        git tag -d $NEW_TAG
        git push origin :refs/tags/$NEW_TAG
    fi

    # 创建新标签并推送
    git tag $NEW_TAG
    if git push origin $NEW_TAG; then
        echo "Tag $NEW_TAG successfully created and pushed."
    else
        echo "Failed to push tag $NEW_TAG."
        exit 1
    fi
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
# pnpm install --registry=https://registry.npmmirror.com/ --no-frozen-lockfile

echo build library
pnpm build

echo copy es to /home/gitlab-runner/builds/9c087466/0/MTE/web/broker-h5
cp -r packages/broker-h5/es /home/gitlab-runner/builds/9c087466/0/MTE/web/broker-h5
cp -r packages/broker-h5/lib /home/gitlab-runner/builds/9c087466/0/MTE/web/broker-h5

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
