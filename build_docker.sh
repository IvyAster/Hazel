#set -e

PROJECT_NAME="hzl-$1"
IMAGE_NAME="hzl/$1"
DOCKERFILE="Dockerfile"
TAG="${2:-usual}"

docker rmi "${IMAGE_NAME}:${TAG}"

cd $PROJECT_NAME
echo "🔨 编译 $PROJECT_NAME"

#linux命令
#sed -i 's#/hzl-system#http://127.0.0.1:11980/hzl-system#g' dist/index.html

npm install
npm run build
cp -r ./public ./dist
if [ "$1" = "system" ]; then
  sed -i '' 's#/hzl-system#http://127.0.0.1:11980/hzl-system#g' dist/index.html
else
  echo "do nothing"
fi
cd ..

docker build \
    -t "${IMAGE_NAME}:${TAG}" \
    -f "$DOCKERFILE" \
    --build-arg PROJECT=${PROJECT_NAME}\
    .