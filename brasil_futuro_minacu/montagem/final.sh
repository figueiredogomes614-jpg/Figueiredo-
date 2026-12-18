#!/bin/bash
# render final 1080p: 5 partes (a do radar por último), junta e põe o áudio já mixado
set -e
cd "$(dirname "$0")"; mkdir -p out/final
TOT=$(node -e "console.log(Math.round((769.48+2.94)*30))")
P=(0 4600 9200 13800 18400 $TOT)
for i in ${ORDEM:-0 2 3 4 1}; do
  a=${P[$i]}; b=$((${P[$((i+1))]}-1)); f=out/final/p$i.mp4
  [ -f $f ] || npx remotion render src/index.ts Video $f --frames=$a-$b --crf=18 --concurrency=4 --log=error --muted
  echo "parte $i ok"
done
printf "file 'p0.mp4'\nfile 'p1.mp4'\nfile 'p2.mp4'\nfile 'p3.mp4'\nfile 'p4.mp4'\n" > out/final/lista.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i out/final/lista.txt -c copy out/final/video_mudo.mp4
ffmpeg -y -loglevel error -i out/final/video_mudo.mp4 -i out/previa/audio.wav -c:v copy -c:a aac -b:a 256k -movflags +faststart -shortest out/minacu_final_1080p.mp4
echo PRONTO
