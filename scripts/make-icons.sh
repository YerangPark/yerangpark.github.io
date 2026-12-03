#!/bin/sh
# docs/public/logo.svg 로 앱 아이콘(PNG)을 만듭니다. 로고를 바꾸면 한 번 다시 실행하세요.
#   sh scripts/make-icons.sh [배경색]   (배경색 기본: #3c8772, 휴대폰 홈 화면 아이콘 바탕)
set -e
cd "$(dirname "$0")/.."
BG="${1:-#3c8772}"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
OUT=docs/public
TMP=$(mktemp -d)
cp "$OUT/logo.svg" "$TMP/logo.svg"

# $1 파일 이름, $2 크기(px), $3 로고 크기 비율(%), $4 배경(transparent 또는 색)
shot() {
  cat > "$TMP/i.html" <<HTML
<html><body style="margin:0;width:$2px;height:$2px;display:grid;place-items:center;background:$4">
<img src="logo.svg" style="width:$3%;height:$3%"></body></html>
HTML
  "$CHROME" --headless=new --hide-scrollbars --force-device-scale-factor=1 --default-background-color=00000000 \
    --window-size="$2,$2" --screenshot="$OUT/$1" "file://$TMP/i.html" 2>/dev/null
  echo "$OUT/$1"
}

shot pwa-192.png 192 100 transparent
shot pwa-512.png 512 100 transparent
# 홈 화면 아이콘: 휴대폰이 모서리를 알아서 깎으므로 바탕을 꽉 채우고 로고를 안쪽에
shot pwa-maskable-512.png 512 76 "$BG"
shot apple-touch-icon.png 180 84 "$BG"
rm -r "$TMP"
