#!/bin/bash
set -e
R=/home/user/MyWinformRepo/zikaron-chai/content2w/reel; P=/home/user/MyWinformRepo/zikaron-chai/marketing/posts; cd $R
declare -A HOOK=(
[2]="הידיים של סבתא. ריח של יום שישי."
[3]="בלי אולם, בלי צלם. רק אקליפטוס והמון אהבה."
[4]="מי מכם מזהה את עצמו? 😄"
[5]="הרגע שהוא עזב, והיא המשיכה לבד"
[6]="ככה נראה היום הראשון שלך"
[7]="היום שבו הוא הפך לחייל, והיא עדיין ראתה את הילד שלה"
[8]="הריקוד עם סבא שהיא תזכור לתמיד"
[9]="יום ראשון בכיתה א׳. התיק גדול ממנו."
[10]="הרגע הזה מהחתונה, שוב באוויר"
[11]="שקיעה, ארמון חול וסבא וסבתא"
[12]="הנשיקה הראשונה של אחות גדולה")
declare -A NAME=([2]=challah [3]=kibbutz_wedding [4]=class_photo [5]=bicycle [6]=birth [7]=bakum [8]=bat_mitzvah [9]=first_grade [10]=wedding_chairs [11]=beach [12]=big_sister)
declare -A MAXF=([5]=130 [8]=120)
for i in 2 3 4 5 6 7 8 9 10 11 12; do
  mkdir -p c$i; rm -f c$i/*.jpg
  ffmpeg -y -hide_banner -loglevel error -i ../clips/c$i.mp4 -vf "fps=30,scale=720:-1" -q:v 4 c$i/%03d.jpg
  N=$(ls c$i | wc -l); [ -n "${MAXF[$i]}" ] && N=${MAXF[$i]}
  if [ $i -le 6 ]; then CFG="{\"hook\":\"${HOOK[$i]}\",\"before\":\"src/b$i.png\",\"after\":\"src/a$i.png\",\"clipDir\":\"c$i\",\"frames\":$N}"; else CFG="{\"hook\":\"${HOOK[$i]}\",\"clipDir\":\"c$i\",\"frames\":$N}"; fi
  node render.js p$i "$CFG" > /dev/null
  D=$(python3 -c "import os;print(len(os.listdir('frames_p$i'))/30)")
  ffmpeg -y -hide_banner -loglevel error -framerate 30 -i frames_p$i/%04d.jpg -i $P/ad_music_5.mp3 -filter_complex "[1:a]atrim=0:$D,afade=t=in:st=0:d=0.3,afade=t=out:st=$(python3 -c "print($D-1.5)"):d=1.5,loudnorm=I=-15.5:TP=-1.5[a]" -map 0:v -map "[a]" -c:v libx264 -pix_fmt yuv420p -crf 20 -c:a aac -b:a 192k -shortest -movflags +faststart ../post_${NAME[$i]}.mp4
  rm -rf frames_p$i
  echo "done $i ${NAME[$i]}"
done
echo ALLDONE
