# Lyric sheet (דף מילים)

One command turns plain lyrics into a one-page PDF and a phone picture.

    node lyric_sheet.cjs song.txt out/

- Hebrew lyrics: "שיר לרגע" look, A4, right to left. Files: `<title> - דף מילים.pdf` and `<title> - דף מילים לטלפון.png`.
- English lyrics: the look shown in the Etsy listing, US Letter. Files: `<Title>_Lyrics.pdf` and `<Title>_Lyrics_phone.png`.
- The language is found from the text. Needs node and playwright, like the clip tool.

## song.txt

Line 1 is the title, line 2 says who it is for, then an empty line, then the customer version of the lyrics.

    אני מחזיק
    לאבא שמעון, ליום הולדת 70

    בית 1
    שלוש בבוקר, עוד לא אור,
    ...

    פזמון
    "אני מחזיק, אני מחזיק",
    ...

    בית 2
    ...

    פזמון

- Headings (בית, פזמון, גשר, סיום, Verse, Chorus, Bridge, Outro) are not printed. The chorus gets the warm color.
  Small notes after a heading are fine: `פזמון x2`, `פזמון (חוזר)`, `פזמון אחרון`, `Final Chorus`, `Chorus (x2)`.
- A heading `פזמון` or `Chorus` with nothing under it repeats the first chorus, which must be above it.
- The PDF prints every chorus in full. The phone picture shows a repeated chorus as one word.
- Title and dedication are read by the family. Check every name before running.

## It stops, on purpose, when

- the text has niqqud, square brackets, or Aba / Ima / Saba / Savta in English letters. That is the Suno version.
- the second line (who it is for) is missing.

## Before sending

Open both files and look. Read the report too: `CHECK` means a line looks like a heading but is printed as lyrics.
`LONG LINES WERE BROKEN` or `SMALL TEXT` means the lyrics are unusually long.
The words must be exactly the words that are sung. Keep customer files outside this repository.

Fonts: Rubik and Cormorant Garamond, both under the SIL Open Font License.
