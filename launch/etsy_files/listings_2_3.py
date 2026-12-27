# Checks the Etsy limits: 13 tags of up to 20 characters, titles under 15 words and 140 characters, field hints up to 120
L={
'1 pet':("Custom Pet Portrait From Photo, Digital Dog or Cat Art, Watercolor, Oil or Royal",
"custom pet portrait, dog portrait custom, cat portrait custom, pet portrait digital, watercolor pet art, pet oil painting, pet line art, royal pet portrait, dog lover gift, cat lover gift, pet mom gift, printable pet art, pet portrait gift"),
'2 song':("Custom Love Song From Your Story, Personalized Valentines or Anniversary Gift, MP3 and Lyrics",
"custom love song, personalized song, custom song gift, song from your story, anniversary song, valentines day song, custom song mp3, song for wife, song for husband, wedding song gift, birthday song gift, song for mom, memorial song"),
'3 memorial':("Pet Memorial Portrait and Video From Photo, Digital Watercolor With Name, Pet Loss Gift",
"pet memorial art, dog memorial gift, cat memorial gift, pet loss gift, pet sympathy gift, rainbow bridge gift, custom pet portrait, animated portrait, living portrait, pet memorial video, dog loss gift, printable memorial, pet keepsake"),
}
H=["The name, and how to say it (for example: Anais, ah-nah-EES).","2-3 real memories or details. You can send more in Etsy Messages.",
"Upload a clear photo with good light and the face visible. You can send up to 2 more in Etsy Messages.","For example: Bella, 2012 - 2026. Leave empty for no text."]
for k,(t,g) in L.items():
    g=[x.strip() for x in g.split(',')]
    assert len(t)<=140 and len(t.split())<15,(k,len(t),len(t.split()))
    assert len(g)==13==len(set(g)) and all(len(x)<=20 for x in g),(k,len(g),[x for x in g if len(x)>20])
    print(k,'ok',len(t.split()),'words')
assert all(len(h)<=120 for h in H)
