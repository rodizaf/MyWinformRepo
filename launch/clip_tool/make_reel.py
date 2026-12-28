"""Builds the short vertical videos (reels) that go with the January posts (reels 6 to 14).

Usage: python3 make_reel.py 6 reel_6.mp4                     full video, 1080x1920, 30 fps
       python3 make_reel.py 6 check.jpg --still 1.5 8 20     single frames, for a quick look
       python3 make_reel.py 6 reel_6_cover.jpg --cover       the cover picture
       python3 make_reel.py all out_folder                   every video and its cover
Needs: ffmpeg, node + playwright, and `pip install opencv-python-headless numpy`.

A reel is one entry in REELS below: which part of which song, which photo lands when, which text shows when.
All times are written in SONG seconds (the moment you hear in the mp3) and turned into video seconds by at().
Lyric times were measured on spectrograms of the songs. A line may only be shown while it is sung.
"""
import argparse, json, math, os, re, subprocess, sys, tempfile
import cv2
import numpy as np

cv2.setNumThreads(1)
HERE = os.path.dirname(os.path.abspath(__file__)); LAUNCH = os.path.dirname(HERE)
SONGS = os.path.join(LAUNCH, 'samples/songs/suno')
PHOTO_DIRS = [p for p in os.environ.get('REEL_PHOTOS', '').split(':') if p] + [os.path.join(LAUNCH, p) for p in (
    'social/photos', 'samples/clip/photos', 'samples/clip/moving', 'site/public/assets/photos')]
W, H, FPS, SR = 1080, 1920, 30, 48000
# background, text, small title, AI line, sound bars, button. Every reel has its own background, so they do not look alike in the profile.
LOOKS = dict(cream=('#F6F1EA', '#2B2622', '#8F4A33', '#4A4440', '#C9785B', '#B05A3A'), sand=('#F3E0CB', '#2B2622', '#8A4229', '#4A3F38', '#BF6745', '#B05A3A'),
             rose=('#F0D8D1', '#2E2220', '#8A3730', '#4B3A37', '#BC5F50', '#A44A3B'), olive=('#E2E5D0', '#282A20', '#84442C', '#42453A', '#B96B4B', '#B05A3A'),
             evening=('#33261F', '#FCF5EB', '#F2C09D', '#E2D7CB', '#E39572', '#BF5E3B'), mint=('#D5E7DC', '#22302A', '#84442C', '#3B4A43', '#B96B4B', '#B05A3A'),
             night=('#22304A', '#FBF5EA', '#F2C79A', '#D9DDE6', '#E39572', '#BF5E3B'), butter=('#F6E2B0', '#2B2622', '#86431F', '#4A4032', '#BF6745', '#B05A3A'),
             sky=('#CFDDE8', '#22282E', '#84442C', '#3A444C', '#B96B4B', '#B05A3A'))
SAFE = (130, 225, 950, 1520)                                                          # apps cover the rest of the screen
CX, CY, PW, PH, BORDER = 540, 845, 912, 700, 16                                       # the photo print
TILT = [-1.5, 1.3, -1.0, 1.6, -1.3, 1.0, -1.7]
NOTE = 'שיר לדוגמה, השמות והסיפור בדויים.<br>המילים, המוזיקה, הקול והתמונות נוצרו בעזרת AI'
SONGS_NOTE = 'שירים לדוגמה, השמות והסיפורים בדויים.<br>המילים, המוזיקה, הקול והתמונות נוצרו בעזרת AI'
PHONE = '<bdi dir=ltr>055-281-2632</bdi>'
MIC = '<svg viewBox="0 0 24 24" width=62 height=62><circle cx=12 cy=12 r=12 fill="#B05A3A"/><path d="M9.3 7.2v9.6l7.6-4.8z" fill="#fff"/></svg>'
BARS = ''.join(f'<i style="height:{h}px"></i>' for h in (14, 24, 38, 30, 46, 26, 16, 34, 50, 40, 22, 30, 44, 28, 18, 36, 26, 42, 32, 20, 14, 28, 38, 24, 14))
OK = '<svg viewBox="0 0 24 24" width=84 height=84><circle cx=12 cy=12 r=12 fill="#5B7F4F"/><path d="M6.5 12.4l3.7 3.7 7.3-7.6" fill="none" stroke="#fff" stroke-width=2.4 stroke-linecap=round stroke-linejoin=round /></svg>'
NO = '<svg viewBox="0 0 24 24" width=84 height=84><circle cx=12 cy=12 r=12 fill="#A9A19A"/><path d="M8 8l8 8M16 8l-8 8" stroke="#fff" stroke-width=2.4 stroke-linecap=round /></svg>'
LOGO = '<h1>שיר לרגע</h1><div class=s>שירים אישיים, מהסיפור שלכם</div>'


def cut(*parts, xf=.2):
    """parts = (song, from, to). Returns the parts, the crossfade and at(part, song second) -> video second."""
    pos, p0 = [], 0
    for _, a, b in parts: pos.append(p0); p0 += b - a - xf
    return dict(parts=parts, xf=xf, dur=p0 + xf), lambda k, t: pos[k] + t - parts[k][1]


def lyric(rows, end):
    """rows = [(video second it is sung, text)]. Every row appears exactly when it is sung and stays to `end`."""
    out = []
    for i, (t, _) in enumerate(rows):
        body = ''.join(f'<div style="visibility:{"visible" if j == i else "hidden"}">{x}</div>' for j, (_, x) in enumerate(rows))
        out.append((t, end, 'low', body, 'sung'))
    return out


def reel_6():                                     # post 4: five questions for grandparents
    a, at = cut(('savta80', 16.15, 45.95)); T = lambda t: at(0, t)
    q = [T(x) for x in (19.29, 23.66, 28.05, 32.34, 36.57, 40.98)]        # beats of the song
    qs = ['איך הכרתם,<br>ומי התחיל עם מי?', 'איזה שיר ניגנו<br>בחתונה שלכם?', 'מה עשיתם אחרי הצהריים<br>כשהייתם בני עשר?',
          'על מה ההורים שלכם<br>הכי כעסו?', 'איזה אוכל של אמא<br>אתם הכי זוכרים?']
    ph = [('1966_building.mp4', (.52, .5, 1.02), (.6, .42, 1.2)), ('1969_wedding.mp4', (.5, .5, 1.02), (.47, .42, 1.22)),
          ('reel_street50s.jpg', (.42, .6, 1.02), (.5, .72, 1.24)), ('reel_pot60s.jpg', (.5, .6, 1.28), (.5, .5, 1.02)),
          ('1976_kitchen.jpg', (.5, .5, 1.02), (.5, .45, 1.18))]
    return dict(name='reel_6_questions', title='חמש שאלות לסבא ולסבתא', look='sand', audio=a, fade=1.1, cover=1.6,
        pile=[(0, '2016_dinner.mp4', (.5, .5, 1.0), (.42, .42, 1.16))] + [(t, *p) for t, p in zip(q, ph)] +
             [(q[5], 'hero-savta-1200.webp', (.52, .47, 1.0), (.52, .42, 1.14))],
        wave=(0, q[5]),
        text=[(0, q[5], 'top', '<h1>חמש שאלות<br>לסבא ולסבתא</h1><div class=s>לארוחת שישי הקרובה</div>', ''),
              (0, q[0], 'low', 'השאלה האחרונה<br>היא הכי טעימה', ''),
              *[(q[i], q[i + 1], 'badge', str(i + 1), 'pop') for i in range(5)],
              *[(q[i], q[i + 1], 'low', qs[i], '') for i in range(5)],
              (q[5], None, 'top', '<h1>תקליטו את<br>התשובות בטלפון</h1><div class=s>עוד עשרים שנה תשמחו שזה אצלכם</div>', ''),
              (q[5] + .5, None, 'end', f'<div class=l>רוצים לשמוע אותן בתור שיר?</div><span class=btn>וואטסאפ {PHONE}</span>', '')])


def reel_7():                                     # post 5: yes, it is AI, and this is the way
    a, at = cut(('barmitzvah', 28.96, 57.2)); T = lambda t: at(0, t)
    b, c, d, e, f = T(32.02), T(36.10), T(39.94), T(47.41), T(52.61)
    return dict(name='reel_7_yes_ai', title='כן, זה AI', audio=a, fade=1.0, cover=1.6,
        pile=[(0, 'sample-barmitzvah|reel_photo_barmitzvah.jpg|sample-barmitzvah.webp', (.5, .5, 1.0), (.55, .42, 1.14)), (b, 'paper'),
              (d, 'reel_yard_saba.jpg', (.38, .56, 1.12), (.42, .5, 1.02)), (T(43.80), 'reel_yard_saba.jpg', (.62, .42, 1.35), (.68, .38, 1.6)),
              (e, 'paper'), (f, 'sample-barmitzvah|reel_photo_barmitzvah.jpg|sample-barmitzvah.webp', (.5, .42, 1.18), (.5, .5, 1.0))],
        wave=(0, f),
        text=[(0, b, 'top', '<h1 class=big>כן, זה AI.</h1><div class=s>אז מה בעצם אנחנו עושים?</div>', ''),
              (0, b, 'low', 'ככה סיפור קטן<br>הופך לשיר', ''),
              (b, c, 'top', '<div class=n>1</div><h1>מתחילים<br>מהסיפור שלכם</h1>', ''),
              (b + .08, d - .1, 'bub', f'<div class=vm>{MIC}<span class=bars>{BARS}</span></div><p>״הוא משחק כדורגל בחצר עד שמחשיך. וסבא? יושב על הספסל ומריע לו.״</p><small>סיפור לדוגמה, המצאנו אותו</small>', ''),
              (b + .3, d - .1, 'lines', '<i></i><i></i>', ''),
              (c, d, 'top', '<div class=n>2</div><h1>הופכים אותו<br>למילים</h1><div class=s>בעזרת AI, ואנחנו עורכים</div>', ''),
              (c + .35, d - .1, 'words', '<div><b>כדורגל בחצר</b> עד שהשמש נעלמת,</div><div><b>סבא על הספסל,</b> <b>מריע לך</b> באמת.</div>', ''),
              (b + .5, c, 'low', 'אפשר גם<br>בהודעה קולית', ''), (c + .8, d, 'low', 'מה שמסומן<br>הגיע מהסיפור', ''),
              (d, e, 'top', '<div class=n>3</div><h1>אתם מאשרים,<br>ורק אז מכינים שיר</h1>', ''),
              *lyric([(T(40.02), 'כדורגל בחצר'), (T(41.50), 'עד שהשמש נעלמת,')], T(43.62)),
              *lyric([(T(43.81), 'סבא על הספסל,'), (T(45.44), 'מריע לך באמת.')], e),
              (e, f, 'top', '<div class=n>4</div><h1>בודקים כל שם,<br>אחד אחד</h1>', ''),
              (e + .12, f, 'names', f'<div class=nm>{NO}<span class=x>שולמית</span></div>', 'pop'),
              (e + .95, f, 'names two', f'<div class=nm>{OK}<span>שלומית</span></div>', 'pop'),
              (e + 1.9, f, 'low', 'ואתם בוחרים<br>מתוך שתי גרסאות', ''),
              (f, None, 'top', LOGO, ''),
              (f + .3, None, 'end', f'<div class=l>שאלות? כתבו לנו, נענה בשמחה</div><span class=btn>וואטסאפ {PHONE}</span>', '')])


def reel_8():                                     # post 6: Shabbat Shira, the first line
    a, at = cut(('savta80', 16.13, 21.32), ('wedding', 13.74, 19.98), ('barmitzvah', 12.48, 26.42), xf=.22)
    w, m, z = at(1, 13.90), at(2, 12.62), at(2, 18.13); y = at(2, 22.40)
    q = '<div class=s>לכבוד שבת שירה, שאלה לשולחן</div><h1 class=mid>מה הייתה השורה הראשונה<br>בשיר על המשפחה שלכם?</h1>'
    return dict(name='reel_8_shabbat_shira', title='מה הייתה השורה הראשונה?', look='evening', note=SONGS_NOTE, audio=a, fade=1.2, level=True, cover=1.0,
        coverpic=('reel_shabbat_table.jpg', (.46, .52, 1.06)),
        pile=[(0, '1988_sofa.jpg', (.5, .5, 1.0), (.5, .42, 1.2)), (w, 'reel_cafe.jpg', (.5, .45, 1.0), (.47, .4, 1.18)),
              (m, '2004_grandson.jpg', (.5, .5, 1.05), (.55, .45, 1.2)),
              (at(2, 16.08), 'sample-barmitzvah|reel_photo_barmitzvah.jpg|sample-barmitzvah.webp', (.5, .5, 1.0), (.53, .45, 1.08)),
              (z, 'reel_shabbat_table.jpg', (.46, .5, 1.0), (.47, .55, 1.14)), (y, '2016_dinner.mp4', (.48, .47, 1.06), (.42, .42, 1.18))],
        wave=(0, z),
        text=[(0, z, 'top', q, ''),
              (0, w, 'chip', 'השיר לסבתא רחל מתחיל ככה', 'video'), (w, m, 'chip', 'השיר לנועה מתחיל ככה', ''), (m, z, 'chip', 'השיר לאיתי מתחיל ככה', ''),
              *lyric([(0, 'בבית של סבתא'), (at(0, 19.055), 'תמיד יש מקום')], w - .1),
              *lyric([(at(1, 13.97), 'זה התחיל בערב של גשם,'), (at(1, 17.50), 'בבית קפה קטן')], m - .1),
              *lyric([(at(2, 12.70), 'נולדת בחורף,'), (at(2, 16.14), 'קטן ומתוק')], z),
              (0, 0, 'low', 'כתבו לנו אותה<br>בתגובות', 'cover'),
              (z, y, 'top', '<h1 class=big>ואצלכם?</h1><div class=s>מה הייתה השורה הראשונה?</div>', ''),
              (y, None, 'top', '<h1>שבת שלום<br>וט״ו בשבט שמח!</h1><div class=s>שיר לרגע, שירים אישיים מהסיפור שלכם</div>', ''),
              (z + .3, None, 'end', '<div class=box>השורה הראשונה שלנו...</div><div class=l>כתבו לנו אותה בתגובות</div><div class=t>גם שורות מצחיקות מתקבלות. וואטסאפ: ' + PHONE + '</div>', ''),
              (z + .5, None, 'caret', '', 'blink')])


def reel_9():                                     # post 8: how did you meet
    a, at = cut(('wedding', 13.94, 43.50)); T = lambda t: at(0, t)
    h, u, z = T(28.60), T(35.52), T(40.05)
    return dict(name='reel_9_how_we_met', title='איך הכרתם?', look='rose', audio=a, fade=1.2, cover=1.0,
        pile=[(0, 'reel_cafe.jpg', (.5, .5, 1.0), (.5, .42, 1.16)), (T(17.50), 'reel_cafe.jpg', (.49, .73, 1.85), (.49, .7, 2.1)), (T(21.40), 'reel_cafe.jpg', (.32, .36, 1.75), (.31, .33, 2.0)),
              (T(24.00), 'reel_cafe.jpg', (.68, .34, 1.8), (.66, .33, 1.6)), (h, 'reel_home_dog.jpg', (.5, .5, 1.0), (.6, .42, 1.18)),
              (T(32.00), 'reel_home_dog.jpg', (.58, .48, 1.3), (.38, .5, 1.14)),
              (u, 'sample-wedding|reel_photo_wedding.jpg|sample-wedding.webp', (.5, .5, 1.0), (.47, .4, 1.2)),
              (z, 'post_8_anniversary.jpg', (.5, .42, 1.0), (.5, .38, 1.12))],
        wave=(0, z),
        text=[(0, h, 'top', '<h1 class=big>איך הכרתם?</h1><div class=s>ככה התשובה נשמעת בתור שיר</div>', ''),
              (h, z, 'top', '<h1>מהסיפור שלכם<br>אנחנו עושים שיר</h1>', ''),
              *lyric([(T(13.97), 'זה התחיל בערב של גשם,'), (T(17.50), 'בבית קפה קטן,')], T(21.25)),
              *lyric([(T(21.45), 'צחקת מבדיחה גרועה,'), (T(24.04), 'ואני נשארתי כאן.')], T(28.50)),
              *lyric([(T(28.73), 'מאז עברו שלוש שנים,'), (T(32.03), 'דירה, כלב ושני עציצים,')], T(35.40)),
              *lyric([(T(35.58), 'ואת עדיין מחייכת'), (T(38.24), 'כשאני שר לך שירים.')], z),
              (0, 0, 'low', 'זה התחיל בערב של גשם,<br>בבית קפה קטן', 'cover'),
              (z, None, 'top', '<h1>ואיך זה התחיל<br>אצלכם?</h1><div class=s>שיר לרגע, שירים אישיים מהסיפור שלכם</div>', ''),
              (z + .25, None, 'end', f'<div class=l>שלחו לנו ״שיר״ בהודעה</div><span class=btn>וואטסאפ {PHONE}</span>', '')])


def reel_10():                                    # post 9: one week to family day (7.2.2027)
    a, at = cut(('savta80', 105.75, 131.90)); T = lambda t: at(0, t)
    b, v, d, x, z = T(108.60), T(115.56), T(118.72), T(123.70), T(127.52)
    row = lambda n, s: f'<div class=row><b>{n}</b><span>{s}</span></div>'
    return dict(name='reel_10_family_day', title='יום המשפחה בעוד שבוע', look='olive', audio=a, fade=.8, cover=1.4,
        pile=[(0, 'hero-grandparents-1080.webp|post_9_grandparents.jpg', (.5, .5, 1.0), (.52, .47, 1.08)), (b, 'paper'),
              (v, 'reel_voice_msg.jpg', (.5, .5, 1.0), (.45, .42, 1.18)), (d, 'paper'), (x, 'paper'),
              (z, '2026_birthday80_candles.mp4', (.5, .5, 1.0), (.5, .42, 1.12))],
        wave=(0, z),
        text=[(0, b, 'top', '<h1>יום המשפחה<br>בעוד שבוע</h1><div class=s>יום ראשון, 7.2</div>', ''),
              (0, b, 'low', 'עוד אפשר<br>להספיק שיר', ''),
              (b, v, 'top', '<h1>מה שולחים לנו?</h1><div class=s>זה מה שצריך כדי להתחיל</div>', ''),
              (b + .14, v, 'r1', row(1, 'למי השיר'), 'pop'), (T(109.92), v, 'r2', row(2, 'איך מבטאים את השם'), 'pop'),
              (T(111.17), v, 'r3', row(3, 'שלושה זיכרונות'), 'pop'),
              (T(111.80), v, 'low', f'שולחים בוואטסאפ<br>{PHONE}', ''),
              (v, d, 'top', '<h1>אפשר להקליט הכל</h1><div class=s>בלי לכתוב מילה</div>', ''),
              (v, d, 'low', 'פשוט שולחים<br>הודעות קוליות', ''),
              (d, x, 'top', '<h1>עד מתי?</h1><div class=s>כדי שהשיר יגיע בזמן</div>', ''),
              (d + .14, x, 'd1', '<div class=dt><em>שולחים את הסיפור</em><strong>עוד הערב</strong><em>יום ראשון, 31.1</em></div>', 'pop'),
              (T(120.60), x, 'd2', '<div class=dt><em>משלמים</em><strong>עד מחר</strong><em>יום שני, 1.2</em></div>', 'pop'),
              (T(121.25), x, 'low', 'יום המשפחה:<br>יום ראשון, 7.2', ''),
              (x, z, 'top', '<h1>לא תספיקו<br>עד מחר?</h1>', ''),
              (x + .1, z, 'ex', '<strong>אקספרס: 24 שעות</strong><em>מהתשלום ומקבלת כל הפרטים</em><p>לשיר בלבד, בלי קליפ,<br>בתוספת 100 ש״ח</p><small>לא סופרים את הזמן עד שאתם מאשרים<br>את המילים, וגם לא שבת וחג</small>', ''),
              (z, None, 'top', LOGO, ''),
              (z + .25, None, 'end', f'<div class=l>שלחו לנו ״שיר״ עוד הערב</div><span class=btn>וואטסאפ {PHONE}</span>', '')])


def reel_11():                                    # Tue 5.1: one WhatsApp message, and the same three sentences sung
    a, at = cut(('wedding', 74.85, 105.2)); T = lambda t: at(0, t)
    n, q, m, z = T(82.95), T(89.70), T(96.90), T(100.15)
    msg = lambda k: '<div class="msg%s">%s</div>' % ('' if k is None else ' hot', '<br>'.join(f'<b>{x}</b>' if i == k else x for i, x in enumerate((
        'פעם נתקענו בצפון.', 'בלי דלק, בלי קליטה.', 'אני בלחץ, והיא צוחקת.'))))
    return dict(name='reel_11_from_message', title='הודעה אחת בוואטסאפ, ומה יצא ממנה', look='mint', audio=a, fade=.9, cover=1.0,
        pile=[(0, 'paper'), (n, 'reel_north_car.jpg', (.5, .5, 1.12), (.5, .5, 1.42)), (q, 'reel_north_car.jpg', (.5, .43, 1.75), (.51, .42, 1.95)),
              (T(93.50), 'reel_north_car.jpg', (.54, .42, 2.3), (.545, .40, 2.6)), (m, 'reel_north_car.jpg', (.44, .41, 2.6), (.46, .42, 2.2)), (z, 'reel_home_dog.jpg', (.5, .5, 1.0), (.56, .44, 1.16))],
        wave=(0, z),
        text=[(0, n, 'top', '<h1>הודעה אחת<br>בוואטסאפ</h1><div class=s>תקשיבו מה יצא ממנה</div>', ''),
              (0, n, 'chat', msg(None), ''), (T(77.83), n, 'chat', msg(0), 'sung'),
              (0, n, 'fine', 'הודעה לדוגמה, המצאנו אותה', ''),
              (0, 0, 'low', 'מזה אפשר<br>לעשות שיר', 'cover'),
              (n, z, 'top', '<h1>ככה היא נשמעת<br>בתור שיר</h1>', ''),
              (T(83.35), q, 'mini', '״בלי דלק, בלי קליטה״', ''), (q + .15, m, 'mini', '״אני בלחץ, והיא צוחקת״', ''),
              *lyric([(T(76.14), 'את זוכרת את הפעם'), (T(77.83), 'שנתקענו בצפון,')], T(82.80)),
              *lyric([(T(83.40), 'בלי דלק ובלי קליטה,'), (T(85.06), 'רק אנחנו והחלון.')], T(88.40)),
              *lyric([(T(89.87), 'גם כשהכל השתבש,'), (T(93.54), 'את רק צחקת.')], T(95.80)),
              (T(97.05), z, 'low', 'ואני ידעתי:', 'sung'), (z, T(105), 'cap', 'אותי כבר לקחת.', 'sung'),
              (z, None, 'top', '<h1>ומה הסיפור<br>שלכם?</h1><div class=s>שיר לרגע, שירים אישיים מהסיפור שלכם</div>', ''),
              (z + .2, None, 'end', f'<div class=l>שלחו לנו ״שיר״ בהודעה</div><span class=btn>וואטסאפ {PHONE}</span>', '')])


def reel_12():                                    # Tue 12.1: parents of children who celebrate in 2027
    a, at = cut(('barmitzvah', 43.62, 60.97), ('barmitzvah', 64.28, 71.74), xf=.14); T = lambda t: at(0, t); U = lambda t: at(1, t)
    b, c, d, e, z = T(47.50), T(50.50), T(57.40), U(64.90), U(68.31)
    return dict(name='reel_12_barmitzvah_2027', title='בר או בת מצווה ב-2027?', look='night', audio=a, fade=.9, cover=1.0,
        pile=[(0, 'hero-mitzvah-1080.webp|post_6_mitzvah.jpg', (.5, .42, 1.0), (.52, .36, 1.16)), (b, 'reel_balcony_stars.jpg', (.6, .5, 1.1), (.66, .42, 1.42)),
              (c, 'reel_dad_skateboard.jpg', (.5, .55, 1.06), (.38, .42, 1.5)),
              (d, 'sample-barmitzvah|reel_photo_barmitzvah.jpg|sample-barmitzvah.webp', (.5, .5, 1.0), (.54, .42, 1.15)),
              (e, 'reel_first_shoes.jpg', (.42, .6, 1.5), (.45, .58, 1.2)), (z, 'reel_first_shoes.jpg', (.5, .55, 1.04), (.56, .56, 1.3))],
        wave=(0, z),
        text=[(0, b, 'top', '<h1>בר או בת מצווה<br>ב-2027?</h1><div class=s>מה שמים בשיר עליהם</div>', ''),
              (0, b, 'low', 'ארבעה דברים קטנים<br>שעושים אותו שלהם', ''),
              (b, c, 'top', '<div class=n>1</div><h1>שאלה שהם<br>תמיד שואלים</h1>', ''),
              *lyric([(T(47.61), 'ובלילות שאלת'), (T(49.20), 'על הכוכבים,')], c),
              (c, d, 'top', '<div class=n>2</div><h1>משהו שהם<br>לימדו אתכם</h1>', ''),
              *lyric([(T(50.58), 'ואנחנו למדנו ממך'), (T(52.88), 'דברים חדשים.')], T(57.15)),
              (d, e, 'top', '<div class=n>3</div><h1>השם שלהם,<br>בפזמון</h1>', ''),
              *lyric([(T(57.51), 'היום אתה בר מצווה,'), (T(59.67), 'איתי')], U(64.50)),
              (e, z, 'top', '<div class=n>4</div><h1>משהו שחשוב לכם<br>שהם יזכרו</h1>', ''),
              (U(65.27), z, 'low', 'תזכור מאיפה באת,', 'sung'), (z, None, 'cap', 'ותלך בדרך שלך', 'sung'),
              (z, None, 'top', LOGO, ''),
              (z + .2, None, 'end', f'<div class=l>חוגגים השנה? ספרו לנו עליהם</div><span class=btn>וואטסאפ {PHONE}</span>', '')])


def reel_13():                                    # Thu 14.1: what to send us (and what nobody needs)
    a, at = cut(('wedding', 105.0, 135.38)); T = lambda t: at(0, t)
    b, c, d, z = T(108.35), T(112.15), T(124.50), T(130.10)
    no = lambda s: f'<div class=row>{NO}<span class=off>{s}</span></div>'
    return dict(name='reel_13_send_us', title='מה שולחים לנו?', look='butter', audio=a, fade=1.0, cover=1.0,
        pile=[(0, 'cta-hatuna.webp', (.5, .4, 1.0), (.52, .36, 1.14)), (b, 'paper'), (c, 'paper'),
              (d, 'hero-hatuna-1080.webp', (.5, .42, 1.0), (.5, .36, 1.16)), (z, 'cta-hatuna.webp', (.52, .37, 1.2), (.5, .4, 1.02))],
        wave=(0, z),
        text=[(0, b, 'top', '<h1>לא יודעים<br>לכתוב שיר?</h1><div class=s>מצוין, לא צריך</div>', ''),
              (0, b, 'low', 'מספיקות<br>כמה הודעות', ''),
              (b, c, 'top', '<h1>מה לא צריך</h1><div class=s>כדי להתחיל</div>', ''),
              (b + .12, c, 'r1', no('חרוזים'), 'pop'), (T(109.35), c, 'r2', no('מילים יפות'), 'pop'), (T(110.35), c, 'r3', no('ערב פנוי'), 'pop'),
              (c, d, 'top', '<h1>מה כן שולחים</h1><div class=s>דוגמה, עם תשובות שהמצאנו</div>', ''),
              (c + .12, d, 'q1', '<em>למי השיר?</em><div class=msg>לנועה, לחתונה שלנו</div>', 'pop'),
              (T(113.90), d, 'q2', f'<em>איך אומרים את השם?</em><div class="msg vm">{MIC}<span class=bars>{BARS}</span></div>', 'pop'),
              (T(116.05), d, 'q3', '<em>שלושה זיכרונות</em><div class=msg>ערב גשם בבית קפה</div>', 'pop'),
              (T(117.40), d, 'q4', '<div class=msg>הבדיחה הגרועה שלי</div>', 'pop'), (T(118.75), d, 'q5', '<div class=msg>נתקענו בצפון בלי דלק</div>', 'pop'),
              (T(112.40), T(119.30), 'low', 'גם הודעות קוליות<br>זה מצוין', ''),
              *lyric([(T(119.47), 'נועה,'), (T(121.13), 'היום אני אומר לך כן,')], T(124.40)),
              (d, z, 'top', '<h1>קודם מקבלים<br>בית ופזמון בכתב</h1><div class=s>לפני שמשלמים. לעשרת הלקוחות הראשונים</div>', ''),
              *lyric([(T(124.70), 'מתחת לחופה,'), (T(127.58), 'מול כולם, אני מוכן.')], z),
              (z, None, 'top', '<h1>על מי יהיה<br>השיר שלכם?</h1><div class=s>שיר לרגע, שירים אישיים מהסיפור שלכם</div>', ''),
              (z + .2, None, 'end', f'<div class=l>שלחו לנו ״שיר״, ונתחיל</div><span class=btn>וואטסאפ {PHONE}</span>', '')])


def reel_14():                                    # Tue 19.1: a gift for the grandfather who needs nothing
    a, at = cut(('barmitzvah', 39.75, 47.36), ('barmitzvah', 64.44, 84.2)); T = lambda t: at(0, t); U = lambda t: at(1, t)
    b, c, d, z = T(43.70), U(64.62), U(71.70), U(77.25)
    fill = lambda s: f'<div class=fill><span>{s}</span><i></i></div>'
    return dict(name='reel_14_grandpa', title='סבא אמר שהוא לא צריך כלום', look='sky', audio=a, fade=1.0, cover=1.0,
        pile=[(0, 'reel_saba_chair.jpg', (.56, .5, 1.02), (.62, .42, 1.2)), (b, 'reel_yard_saba.jpg', (.55, .5, 1.12), (.68, .4, 1.5)), (c, 'paper'),
              (d, 'post_7_saba.jpg', (.5, .42, 1.0), (.42, .36, 1.18)), (z, 'post_7_saba.jpg', (.36, .33, 1.5), (.42, .37, 1.2))],
        wave=(0, z),
        text=[(0, b, 'top', '<h1>סבא אמר שהוא<br>לא צריך כלום</h1>', ''), (0, b, 'low', 'כמו בכל<br>יום הולדת', ''),
              (b, c, 'top', '<h1>בשיר לנכד<br>סבא קיבל שורה אחת</h1>', ''),
              *lyric([(T(43.81), 'סבא על הספסל,'), (T(45.30), 'מריע לך באמת.')], T(47.25)),
              (c, d, 'top', '<h1 class=big>מגיע לו שיר</h1><div class=s>תשלימו את השורות, ויש לנו התחלה</div>', ''),
              (c + .12, d, 'r1', fill('הוא תמיד אומר'), 'pop'), (U(66.9), d, 'r2', fill('הוא מתקן לבד'), 'pop'), (U(68.7), d, 'r3', fill('בכל ארוחה הוא מספר'), 'pop'),
              (d, z, 'top', '<h1>ומהשורות האלה<br>עושים שיר עליו</h1><div class=s>ברקע: השיר לבר מצווה של הנכד</div>', ''),
              *lyric([(U(71.80), 'ותדע שתמיד'), (U(75.60), 'יש בית')], z), (z, U(80.70), 'cap', 'שמחכה לך.', 'sung'),
              (z, None, 'top', '<h1>מה סבא שלכם<br>תמיד אומר?</h1><div class=s>כתבו לנו בתגובות</div>', ''),
              (z + .2, None, 'end', f'<div class=l>רוצים שיר עליו?</div><span class=btn>וואטסאפ {PHONE}</span>', '')])


REELS = {'6': reel_6, '7': reel_7, '8': reel_8, '9': reel_9, '10': reel_10, '11': reel_11, '12': reel_12, '13': reel_13, '14': reel_14}

CSS = '''@font-face{font-family:R;src:url(file://FONTS/rubik-hebrew.woff2);font-weight:300 900;unicode-range:U+0590-05FF,U+20AA,U+FB1D-FB4F}
@font-face{font-family:R;src:url(file://FONTS/rubik-latin.woff2);font-weight:300 900;unicode-range:U+0000-024F,U+2000-206F}
*{margin:0;box-sizing:border-box}html,body{background:transparent}body{width:1080px;height:1920px;position:relative;font-family:R;direction:rtl;color:INK;text-align:center;white-space:nowrap}
body>div{position:absolute;left:110px;right:110px;display:flex;flex-direction:column;justify-content:center;align-items:center}
.top{top:230px;height:242px}h1{font-size:76px;line-height:1.12;font-weight:700}h1.big{font-size:124px;line-height:1.05}h1.mid{font-size:67px;line-height:1.15}
.s{font-size:41px;line-height:1.25;color:SUB;margin-top:10px;font-weight:500}.n{position:absolute;top:0;right:22px;width:88px;height:88px;border-radius:50%;background:#B05A3A;color:#fff;font-size:56px;font-weight:700;line-height:88px}
.low{top:1286px;height:148px;font-size:66px;line-height:74px;font-weight:700}
.note{top:1445px;height:74px;font-size:32px;line-height:37px;color:NOTE}
.end{top:1224px;height:212px;gap:12px}.l{font-size:52px;font-weight:700;line-height:1.2}.t{font-size:33px;line-height:1.2;color:NOTE}
.btn{background:BTN;color:#fff;font-size:52px;line-height:1.2;font-weight:700;border-radius:60px;padding:21px 50px}
.box{width:760px;height:82px;border:3px solid #C9785B;border-radius:44px;background:#fff;font-size:42px;line-height:76px;color:#6F6761;text-align:right;padding-right:58px}
.caret{top:1239px;height:52px;left:884px!important;right:auto!important;width:4px;background:#B05A3A}
.badge{top:512px;height:128px;left:796px!important;right:auto!important;width:128px;border-radius:50%;background:#B05A3A;color:#fff;font-size:82px;font-weight:700}
.chip{top:1148px;height:66px;left:50%!important;right:auto!important;transform:translateX(-50%);padding:0 36px;border-radius:40px;background:BTN;color:#fff;font-size:38px;font-weight:600}
.bub{top:520px;height:366px;background:#EFE3D6;border-radius:38px;padding:0 44px;gap:14px;left:130px!important;right:130px!important}.bub p{font-size:46px;line-height:1.28;font-weight:500;white-space:normal;text-align:right;width:100%}.bub small{font-size:32px;color:#8F4A33;width:100%;text-align:right}
.vm{display:flex;gap:22px;align-items:center;width:100%}.bars{display:flex;gap:9px;align-items:center}.bars i{width:9px;border-radius:5px;background:#C9785B}
.words{top:906px;height:270px;gap:14px;font-size:44px;line-height:1.4;font-weight:500;left:130px!important;right:130px!important}.words b{font-weight:700;color:#A34E2F;background:#F8E4D8;border-radius:12px;padding:4px 10px}
.lines{top:0;height:1920px}.lines i{position:absolute;left:100px;width:660px;height:3px;border-radius:2px;background:#E3D6C8;top:1038px}.lines i+i{top:1114px}
.names{top:560px;height:250px}.names.two{top:860px}.nm{display:flex;align-items:center;gap:40px;font-size:128px;font-weight:700;line-height:1.2}.nm .x{color:#A9A19A;text-decoration:line-through;text-decoration-thickness:9px}
.r1{top:528px;height:200px}.r2{top:745px;height:200px}.r3{top:962px;height:200px}.row{width:100%;display:flex;align-items:center;gap:34px;padding-right:26px}.row b{flex:none;width:108px;height:108px;border-radius:50%;background:#B05A3A;color:#fff;font-size:66px;line-height:108px}.row span{font-size:70px;font-weight:700}
.d1{top:512px;height:326px}.d2{top:858px;height:326px}.dt{width:780px;background:#F6E7DC;border-radius:34px;padding:22px 0 26px}.dt strong{display:block;font-size:98px;line-height:1.12;color:#A34E2F}.dt em{display:block;font-style:normal;font-size:46px;font-weight:500;line-height:1.3}
.ex{top:512px;height:664px;gap:6px}.ex strong{font-size:90px;line-height:1.15;color:#A34E2F}.ex em{font-style:normal;font-size:48px;font-weight:500}.ex p{font-size:62px;font-weight:700;line-height:1.24;margin:38px 0}.ex small{font-size:40px;line-height:1.35;color:#4A4440}
.msg{background:#DDF1CF;border-radius:34px 34px 34px 8px;padding:16px 34px;font-size:46px;line-height:1.3;font-weight:500;color:#22302A;text-align:right}.msg.vm{width:auto;padding:12px 30px}
.chat{top:560px;height:420px;left:130px!important;right:130px!important}.chat .msg{font-size:68px;line-height:1.5;padding:34px 44px;width:790px;border-radius:44px 44px 44px 10px}.chat .msg b{font-weight:500}
.chat .msg.hot{background:none;color:transparent}.chat .msg.hot b{color:#22302A;background:#F7C9A8;border-radius:14px;box-shadow:0 0 0 9px #F7C9A8}
.fine{top:1030px;height:60px;font-size:36px;color:#84442C;font-weight:500}.mini{top:1108px;height:82px;left:50%!important;right:auto!important;transform:translateX(-50%);padding:0 40px;border-radius:40px 40px 40px 10px;background:#DDF1CF;color:#22302A;font-size:46px;font-weight:500}
.cap{top:1096px;height:96px;left:50%!important;right:auto!important;transform:translateX(-50%);padding:0 44px;border-radius:48px;background:#FFFDF8;color:#2B2622;font-size:62px;font-weight:700}
.off{color:#9A928B;text-decoration:line-through;text-decoration-thickness:7px}
.q1,.q2,.q3,.q4,.q5{left:150px!important;right:150px!important;align-items:flex-start!important;gap:6px;justify-content:flex-start!important}.q1 em,.q2 em,.q3 em{font-style:normal;font-size:40px;line-height:50px;font-weight:700;color:#8F4A33}
.q1{top:514px;height:140px}.q2{top:660px;height:140px}.q3{top:808px;height:140px}.q4{top:970px;height:92px}.q5{top:1076px;height:92px}
.fill{width:100%;display:flex;flex-direction:column;align-items:flex-start;gap:62px;padding:0 34px}.fill span{font-size:62px;line-height:1.1;font-weight:700}.fill i{width:100%;height:4px;border-radius:2px;background:#C9B8A8}'''

JS = '''const {chromium}=require('playwright');const fs=require('fs');const d=process.argv[2];const J=JSON.parse(fs.readFileSync(d+'/t.json'));
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});let i=0;const out=[];
for(const [cls,html] of J.items){fs.writeFileSync(d+'/t.html','<!doctype html><meta charset=utf-8><style>'+J.css+'</style><body><div class="'+cls+'">'+html+'</div></body>');
await p.goto('file://'+d+'/t.html');await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:d+'/'+(i++)+'.png',omitBackground:true});}
await b.close();})();'''


def run(cmd, **k): return subprocess.run(cmd, check=True, capture_output=True, text=True, **k)


def ease(x): x = min(1., max(0., x)); return x * x * (3 - 2 * x)


def find(names):
    for n in names.split('|'):
        for d in PHOTO_DIRS:
            if os.path.exists(os.path.join(d, n)): return os.path.join(d, n)
    sys.exit(f'photo not found: {names} (set REEL_PHOTOS to the folder that has it)')


# ---------- sound ----------
def loud(path):
    e = run(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-af', 'ebur128=peak=true', '-f', 'null', '-']).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', e)[-1]), float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS', e)[-1])


def raw(path, ss=None, t=None):
    c = ['ffmpeg', '-v', 'error', '-i', path, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-']
    a = np.frombuffer(subprocess.run(c, check=True, capture_output=True).stdout, np.float32).reshape(-1, 2)
    return a if ss is None else a[round(ss * SR):round((ss + t) * SR)]


def save(path, a):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_f32le', path], input=a.astype(np.float32).tobytes(), check=True)


def build_audio(R, tmp):
    A, out = R['audio'], None
    for song, t0, t1 in A['parts']:
        p = raw(os.path.join(SONGS, f'{song}_he_suno.mp3'), t0, t1 - t0).copy()
        if R.get('level'):                                          # different songs: bring every part to the same loudness first
            save(f'{tmp}/p.wav', p); p *= 10 ** ((-16 - loud(f'{tmp}/p.wav')[0]) / 20)
        if out is None: out = p; continue
        n = round(A['xf'] * SR); r = np.linspace(0, np.pi / 2, n)[:, None]
        out[-n:] = out[-n:] * np.cos(r) + p[:n] * np.sin(r); out = np.vstack([out, p[n:]])
    n = round(.006 * SR); out[:n] *= np.linspace(0, 1, n)[:, None]
    n = round(R['fade'] * SR); out[-n:] *= (np.linspace(1, 0, n) ** 1.6)[:, None]
    save(f'{tmp}/j.wav', out); g = -14 - loud(f'{tmp}/j.wav')[0]
    for _ in range(4):                                              # loudness -14 LUFS, limiter keeps the true peak low
        run(['ffmpeg', '-v', 'error', '-y', '-i', f'{tmp}/j.wav', '-af', f'volume={g:.2f}dB,aresample=192000,alimiter=limit={10 ** (-2.3 / 20):.4f}:attack=2:release=60:level=false:latency=true,aresample={SR}',
             '-c:a', 'pcm_f32le', f'{tmp}/m.wav'])
        i, tp = loud(f'{tmp}/m.wav')
        if abs(i + 14) < .12: break
        g += -14 - i
    print(f'sound: {len(out) / SR:.2f} s, {i} LUFS, true peak {tp} dB')
    return f'{tmp}/m.wav'


# ---------- text ----------
def sprites(items, tmp, look):
    css = CSS.replace('FONTS', os.path.join(LAUNCH, 'site/public/fonts'))
    for k, v in zip(('INK', 'SUB', 'NOTE', 'BTN'), (look[1], look[2], look[3], look[5])): css = css.replace(k, v)
    json.dump(dict(css=css, items=items), open(f'{tmp}/t.json', 'w'))
    open(f'{tmp}/t.cjs', 'w').write(JS)
    env = dict(os.environ, NODE_PATH=run(['npm', 'root', '-g']).stdout.strip()); run(['node', f'{tmp}/t.cjs', tmp], env=env); out = []
    for i, (cls, html) in enumerate(items):
        im = cv2.imread(f'{tmp}/{i}.png', cv2.IMREAD_UNCHANGED).astype(np.float32); ys, xs = np.where(im[..., 3] > 0)
        x0, y0, x1, y1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
        if x0 < SAFE[0] or y0 < SAFE[1] or x1 > SAFE[2] or y1 > SAFE[3]: print('OUTSIDE SAFE AREA', cls, (x0, y0, x1, y1), html[:60])
        x0, y0, x1, y1 = x0 - 24, y0 - 24, x1 + 24, y1 + 24          # room to move and grow
        out.append((im[y0:y1, x0:x1, :3], im[y0:y1, x0:x1, 3:] / 255, (x0, y0)))
    return out


def put(f, s, op, dy=0., k=1.):
    if op <= .003: return
    c, al, (x, y) = s; h, w = al.shape[:2]
    if k != 1 or dy:
        M = np.float32([[k, 0, (1 - k) * w / 2], [0, k, (1 - k) * h / 2 + dy]])
        c = cv2.warpAffine(c, M, (w, h), borderMode=cv2.BORDER_REPLICATE); al = cv2.warpAffine(al, M, (w, h))[..., None]
    r = f[y:y + h, x:x + w]; q = al * op; r *= 1 - q; r += c * q


# ---------- photos ----------
class Print:
    def __init__(s, i, item, end):
        s.t0, s.name, s.end = item[0], item[1], end; s.v = item[2:] or None; s.first = i == 0
        s.ang = 0 if s.name == 'paper' else TILT[i % 7]; s.src = None; s.dx = -80 if i % 2 else 80

    def load(s):
        if s.src is not None: return
        if s.name == 'paper': s.src = [np.full((70, 91, 3), (243, 250, 254), np.uint8)]; s.v = ((.5, .5, 1.), (.5, .5, 1.)); return
        p = find(s.name); zoom = max(s.v[0][2], s.v[1][2]); w = int(PW * min(zoom, 1.9) * 1.1)
        if p.endswith('.mp4'):
            h = int(w * 1244 / 1664 / 2) * 2; w = w // 2 * 2; c = os.path.join(tempfile.gettempdir(), f'reel_{os.path.basename(p)[:-4]}_{w}.npy')
            if not os.path.exists(c):                               # 24 -> 30 fps with real in-between frames; slow, so the result is kept
                r = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-an', '-vf', f'scale={w}:{h}:flags=lanczos,minterpolate=fps={FPS}:mi_mode=mci', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], capture_output=True, check=True).stdout
                np.save(f'{c}.{os.getpid()}.npy', np.frombuffer(r, np.uint8).reshape(-1, h, w, 3)); os.replace(f'{c}.{os.getpid()}.npy', c)
            s.src = np.load(c, mmap_mode='r')
        else:
            im = cv2.imread(p); k = max(w / im.shape[1], w * PH / PW / im.shape[0])
            s.src = [cv2.resize(im, None, fx=k, fy=k, interpolation=cv2.INTER_AREA if k < 1 else cv2.INTER_CUBIC)]

    def pose(s, t):
        e = 1. if s.first else 1 - (1 - min(1., max(0., (t - s.t0 + .12) / .46))) ** 3
        return CX + s.dx * (1 - e), CY + 70 * (1 - e), s.ang + (6 if s.dx > 0 else -6) * (1 - e), 1.12 - .12 * e, 1. if s.first else min(1., max(0., (t - s.t0 + .12) / .13))

    def matrix(s, cx, cy, ang, sc, w, h, k=1.):
        a = math.radians(ang); c, q = math.cos(a) * sc, math.sin(a) * sc
        return np.float32([[c * k, -q * k, cx - (c * w - q * h) * k / 2], [q * k, c * k, cy - (q * w + c * h) * k / 2]])

    def draw(s, f, t, shadow=True, body=True):
        cx, cy, ang, sc, al = s.pose(t)
        if al <= 0: return
        s.load(); ow, oh = PW + 2 * BORDER, PH + 2 * BORDER; R = (0, 340, W, 1440); ox, oy, x1, y1 = R; size = (x1 - ox, y1 - oy); cx -= ox; cy -= oy
        reg = f[oy:y1, ox:x1]
        m = cv2.warpAffine(cv2.copyMakeBorder(np.ones((oh, ow), np.float32), 2, 2, 2, 2, cv2.BORDER_CONSTANT), s.matrix(cx, cy, ang, sc, ow + 4, oh + 4), size)
        if shadow:
            sm = cv2.GaussianBlur(cv2.resize(m, (size[0] // 4, size[1] // 4), interpolation=cv2.INTER_AREA), (0, 0), 6)
            sm = cv2.resize(sm, size, interpolation=cv2.INTER_LINEAR); sm[12:] = sm[:-12].copy(); sm[:12] = 0; sm = sm[..., None] * .30 * al
            reg *= 1 - sm; reg += np.float32([40, 55, 75]) * sm * .5
        if not body: return
        m = (m * al)[..., None]; reg *= 1 - m; reg += np.float32([252, 254, 255]) * m
        if s.name == 'paper': return
        im = s.src[min(len(s.src) - 1, max(0, int((t - s.t0 + (0 if s.first else .1)) * FPS)))]; sh, sw = im.shape[:2]
        u = min(1., max(0., (t - s.t0) / max(.1, s.end - s.t0 + .4))); v = [p + (q - p) * u for p, q in zip(*s.v)]
        vw = min(sw, sh * PW / PH) / v[2]; vh = vw * PH / PW                            # visible part of the photo
        px = min(sw - vw / 2, max(vw / 2, v[0] * sw)); py = min(sh - vh / 2, max(vh / 2, v[1] * sh)); k = PW / vw
        M = s.matrix(cx, cy, ang, sc, 0, 0, k); M[:, 2] -= M[:, :2] @ np.float32([px, py])
        pic = cv2.warpAffine(im, M, size, flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
        mi = cv2.warpAffine(cv2.copyMakeBorder(np.ones((PH, PW), np.float32), 2, 2, 2, 2, cv2.BORDER_CONSTANT), s.matrix(cx, cy, ang, sc, PW + 4, PH + 4), size)
        mi = (mi * al)[..., None]; reg *= 1 - mi; reg += pic * mi


# ---------- one reel ----------
class Reel:
    def __init__(s, key, tmp):
        s.R = R = REELS[key](); s.tmp = tmp; look = LOOKS[R.get('look', 'cream')]; bgr = lambda c: np.float32([int(c[i:i + 2], 16) for i in (5, 3, 1)])
        s.color = bgr(look[4]); s.n = int(R['audio']['dur'] * FPS + 1e-6); s.dur = s.n / FPS
        s.text = [(a, s.dur + 9 if b is None else b, fl) for a, b, _, _, fl in R['text']] + [(0, s.dur + 9, '')]
        s.spr = sprites([(c, h) for _, _, c, h, _ in R['text']] + [('note', R.get('note', NOTE))], tmp, look)
        P = R['pile']; s.pile = [Print(i, p, P[i + 1][0] if i + 1 < len(P) else s.dur) for i, p in enumerate(P)]
        y, x = np.mgrid[0:H, 0:W].astype(np.float32); g = np.clip(np.hypot((x - 540) / 900, (y - 850) / 1250), 0, 1.2) ** 2
        s.bg = (bgr(look[0]) + 3) * (1 - .055 * g)[..., None] + np.random.default_rng(1).uniform(-.5, .5, (H, W, 1)).astype(np.float32); s.base = {}; s.wav = None

    def sound(s): s.wav = build_audio(s.R, s.tmp); s.bars()

    def bars(s):
        a = raw(s.wav).mean(1); s.BT = .09; e = [np.sqrt((a[max(0, int((i - .5) * s.BT * SR)):int((i + .5) * s.BT * SR)] ** 2).mean() + 1e-9) for i in range(int(s.dur / s.BT))]
        d = 20 * np.log10(e); s.b = np.clip((d - np.percentile(d, 98) + 18) / 18, 0, 1.05) ** 1.5
        s.wy, s.wx = np.mgrid[0:56, 0:820].astype(np.float32) + .5

    def wave(s, f, t, op):
        if op <= 0 or s.wav is None: return
        kc = t / s.BT; al = np.zeros((56, 820), np.float32)
        for i in range(int(kc) - 19, int(kc) + 21):
            x = 410 + (i - kc) * 21; b = s.b[abs(i)] if abs(i) < len(s.b) else 0
            if abs(x - 410) > 402: continue
            x0, x1 = max(0, int(x - 8)), min(820, int(x + 9)); hl = max(0, (11 + b * 44) / 2 - 5.5)
            q = np.clip(.5 - (np.hypot(s.wx[:, x0:x1] - x, np.maximum(np.abs(s.wy[:, x0:x1] - 28) - hl, 0)) - 5.5), 0, 1)
            al[:, x0:x1] = np.maximum(al[:, x0:x1], q * min(1, (410 - abs(x - 410)) / 110) * (.42 + .58 * min(1, max(0, (410 - x) / 21 + .5))))
        r = f[1228:1284, 130:950]; q = al[..., None] * op; r *= 1 - q; r += s.color * q

    def frame(s, t, cover=False):
        k = max(i for i, p in enumerate(s.pile) if p.t0 - .12 <= t); landed = t >= s.pile[k].t0 + .36 or s.pile[k].first
        key = (k, landed)
        if key not in s.base:                                       # everything below the moving print never changes
            s.base = {key: s.bg.copy()} if not landed else {**s.base, key: s.bg.copy()}
            for p in s.pile[max(0, k - 2):k]: p.draw(s.base[key], p.end - .13 if p is s.pile[k - 1] else p.end + .4)
            if landed: s.pile[k].draw(s.base[key], t, body=False)
            for p in s.pile[:max(0, k - 2)]: p.src = None
        f = s.base[key].copy()
        if not landed: p = s.pile[k - 1]; p.draw(f, t, shadow=False) if t < s.pile[k].t0 + .1 else None
        s.pile[k].draw(f, t, shadow=not landed)
        a, b = s.R['wave']; s.wave(f, t, 1 - ease((t - b) / .15))
        for (t0, t1, fl), sp in zip(s.text, s.spr):
            if fl == 'cover':
                if cover: put(f, sp, 1)
                continue
            if cover and fl in ('sung', 'video') and any(x[4] == 'cover' for x in s.R['text']): continue
            if not t0 - .15 <= t < t1: continue
            o = 1 - ease((t - t1 + .14) / .13); i = 1. if t0 <= .1 else ease((t - t0 + .10) / .10) if fl == 'sung' else ease((t - t0 + .02) / .20)
            if fl == 'blink': put(f, sp, i * (1. if (t - t0) % 1. < .55 else 0)); continue
            z = 1.
            if fl == 'pop' and t0 > .1: x = min(1., max(0., (t - t0) / .28)); z = 1 + .16 * (1 - x) ** 2 * (1 if x else 1)
            put(f, sp, i * o, 0 if fl in ('sung', 'pop') or t0 <= .1 else 14 * (1 - i), z)
        return np.clip(f + .5, 0, 255).astype(np.uint8)

    def video(s, out):
        s.sound()
        ff = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', s.wav, '-map', '0:v', '-map', '1:a',
                               '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
                               '-c:v', 'libx264', '-profile:v', 'high', '-crf', '18', '-preset', 'medium', '-maxrate', '10M', '-bufsize', '16M', '-g', '60', '-c:a', 'aac', '-b:a', '256k', '-ar', str(SR), '-t', f'{s.dur:.4f}',
                               '-map_metadata', '-1', '-metadata', f"title={s.R['title']}", '-movflags', '+faststart', out], stdin=subprocess.PIPE)
        for n in range(s.n):
            ff.stdin.write(s.frame(n / FPS).tobytes())
            if n % 150 == 0: print(f'{n}/{s.n}', flush=True)
        ff.stdin.close()
        if ff.wait(): sys.exit('ffmpeg failed')
        i, tp = loud(out); print(f'saved {out}: {s.dur:.2f} s, {i} LUFS, true peak {tp} dB')

    def still(s, t, out, cover=False):
        f = s.frame(t, cover)
        if cover: f = cv2.warpAffine(f, np.float32([[1, 0, 0], [0, 1, 78]]), (W, H), borderMode=cv2.BORDER_REPLICATE)   # the profile page cuts covers to 3:4
        cv2.imwrite(out, f, [cv2.IMWRITE_JPEG_QUALITY, 92])

    def cover(s, out):
        c = s.R.get('coverpic'); s.wav = None; s.base = {}
        if c: s.pile = [Print(0, (0, c[0], c[1], c[1]), 9)]
        s.still(s.R['cover'], out, True)


if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('reel', choices=[*REELS, 'all']); ap.add_argument('out')
    ap.add_argument('--still', type=float, nargs='+'); ap.add_argument('--cover', action='store_true'); A = ap.parse_args()
    for key in (REELS if A.reel == 'all' else [A.reel]):
        with tempfile.TemporaryDirectory(prefix='reel_') as tmp:
            r = Reel(key, tmp)
            if A.still:
                r.sound()
                for t in sorted(A.still): r.still(t, f'{os.path.splitext(A.out)[0]}_{t:05.2f}.jpg')
                print(f'length {r.dur:.2f} s')
            elif A.cover: r.cover(A.out)
            elif A.reel == 'all':
                name = re.match(r'reel_\d+', r.R['name'])[0]
                r.video(os.path.join(A.out, r.R['name'] + '.mp4')); r.cover(os.path.join(A.out, name + '_cover.jpg'))
            else: r.video(A.out)
