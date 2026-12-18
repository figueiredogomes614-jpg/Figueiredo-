#!/bin/bash
# prévia baixa: 5 partes de ~2,5 min, junta e mixa o áudio inteiro de uma vez
set -e
cd "$(dirname "$0")"; mkdir -p out/previa
TOT=$(node -e "console.log(Math.round((769.48+2.94)*30))")
P=(0 4600 9200 13800 18400 $TOT)
for i in 0 1 2 3 4; do
  a=${P[$i]}; b=$((${P[$((i+1))]}-1)); f=out/previa/p$i.mp4
  [ -f $f ] || npx remotion render src/index.ts Video $f --frames=$a-$b --scale=0.5 --crf=30 --concurrency=4 --log=error --muted
done
printf "file 'p0.mp4'\nfile 'p1.mp4'\nfile 'p2.mp4'\nfile 'p3.mp4'\nfile 'p4.mp4'\n" > out/previa/lista.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i out/previa/lista.txt -c copy out/previa/video_mudo.mp4
[ -n "$REFAZ_AUDIO" ] || [ ! -s out/previa/audio.wav ] && npx remotion render src/index.ts Video out/previa/audio.wav --codec=wav --log=error || true
ffmpeg -y -loglevel error -i out/previa/video_mudo.mp4 -i out/previa/audio.wav -c:v copy -c:a aac -b:a 160k -shortest out/previa_minacu.mp4
echo PRONTO
