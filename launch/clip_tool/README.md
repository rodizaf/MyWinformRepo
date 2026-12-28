# Clip tool

Builds the "song and clip" package from family photos, a finished song and the lyric times.

    pip install opencv-python-headless numpy      # once per machine; also needs ffmpeg, node and playwright
    python3 make_clip.py orders_example/sample_savta.json wide clip_wide.mp4     # 1920x1080, for a screen or projector
    python3 make_clip.py orders_example/sample_savta.json tall clip_tall.mp4     # 1080x1920, for the phone
    python3 make_clip.py ... tall short.mp4 --from 46 --to 90.6 --hook "line | line"     # short cut with a headline
    python3 make_clip.py ... wide check.jpg --still 8 20 55                      # single frames, a few seconds

A full song (about 3 minutes) takes about 4 to 5 minutes per version on 4 cores.

## One order

1. Keep the customer's photos, song and `clip.json` outside this repository. Nothing of a customer is committed here.
2. Copy `orders_example/sample_savta.json` and change: `photos`, `audio`, `duration`, `intro`, `outro`, `lines`, `scenes`.
   - `lines`: start and end second of each sung line, then the text. `|` marks where the vertical version breaks the line.
   - `scenes`: which photo starts when. `view` is centre x, centre y and zoom at the start and at the end.
   - `video` on a photo is its 5 second moving version. It plays once when the photo appears, then holds its last frame.
   - Remove `note` for a customer. It is the disclosure line of the sample. The customer already knows AI is used.
3. Moving photos: Kling 4.5 on Higgsfield, 5 seconds, 1080p, 4:3, the photo as start image, 12.5 credits each.
   Ask for a locked camera, small natural movement and unchanged faces. Compare the faces with the photo before use.
   Animate photos of adults only. Photos with children stay still and are not uploaded, until Higgsfield support answers
   the question in `launch/טקסטים שמחכים לך.md`. The sample follows the same rule.
4. Take the line times from the audio itself (faster-whisper with word times), then check two or three lines by ear.
5. Check stills first, then render, then watch the whole clip with sound.
