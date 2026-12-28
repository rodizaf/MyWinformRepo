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

## Reels

`make_reel.py` builds the short videos for the January posts (reels 6 to 14), 1080x1920, about 25 to 30 seconds each.

    python3 make_reel.py 9 reel_9.mp4                     # one video, about a minute and a half
    python3 make_reel.py 9 check.jpg --still 1 7.6 27     # single frames first
    python3 make_reel.py 9 reel_9_cover.jpg --cover       # the cover picture
    python3 make_reel.py all out_folder                   # everything

- Each reel is one function at the top of the script: which part of which song, which photo lands when, which text shows when.
  Times are seconds in the song file, so a line is written with the moment you hear it.
- To check what is sung when nobody can listen: `pip install sherpa-onnx` plus the files `sherpa-onnx-whisper-turbo` (Hebrew speech to text)
  and `UVR-MDX-NET-Voc_FT.onnx` (voice only) from the sherpa-onnx releases on GitHub. Cut the song into pieces of about 8 seconds for the voice file, it needs a lot of memory.
- A lyric line appears when it is sung and is never shown over a part where it is not sung.
- Photos are looked up in `launch/social/photos` and in the sample folders. For another folder set `REEL_PHOTOS=/path`.
- The script prints `OUTSIDE SAFE AREA` when a text would sit under the buttons of Instagram or TikTok. Fix it before rendering.
- The two AI lines at the bottom stay on screen for the whole video. Keep them.
- Each reel has its own background (`look=` in its function, colours in `LOOKS`), so the videos do not look alike in the profile. Text and photo style stay the same.
- Covers sit a little lower than the video itself, because the profile page cuts them to 3:4 and would touch the title.
- The end of every run prints length, loudness (goal -14 LUFS) and true peak (under -1.5 dB). Then watch it once with sound.
- Reel 10 has fixed dates (31.1, 1.2, 7.2). Change them in `reel_10()` before using it for another holiday.
- Reel 12 says 2027. Reel 13 says that the verse and chorus before payment are for the first ten customers: take that line out of `reel_13()` after the tenth.
- Do not end a reel of the bar mitzvah song on "ותדע שתמיד": it is half a sentence. Reel 12 stops one line earlier, reel 14 goes on to "שמחכה לך".
- Reels 12 and 14 join two places of the same song. The places were chosen where rhythm and harmony match (offsets 3.45 s and 17.28 s between the two). Move both sides together, or the join will be heard.
- Text parts for a message: `chat` (big bubble, `hot` marks one line), `mini` (bubble on a photo), `cap` (a sung line on the last photo, above the button).
