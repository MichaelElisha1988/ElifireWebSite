/**
 * "מילים של היום" — rotating daily excerpt shown on the home page.
 *
 * To add an entry: append one object to the list below and push.
 * The home page picks one entry per calendar day (by day-of-year),
 * so the list cycles automatically with no backend and no daily work.
 * Keep excerpts short (1-2 lines). `source` is shown under the quote.
 */
export interface DailyWord {
  text: string;
  source: string;
}

export const DAILY_WORDS: DailyWord[] = [
  { text: 'התהליך תמיד קשה, אבל הפרי מתוק כשנוגסים', source: 'שיר של אבא' },
  { text: 'אני יושב ושותק, רק מסתכל ונרגע', source: 'שיר של אבא' },
  { text: 'כי עוד תגיעו לאיזה יום, שבו אתם תהיו גדולים', source: 'שיר של אבא' },
  { text: 'אני תמיד אשמור עליכם, יחד עם אלוקים', source: 'שיר של אבא' },
  { text: 'העיר נוצצת בחושך, אורות מהבהבים רוקדים איתי', source: 'אין שתיים כשאנחנו יחד' },
  { text: 'הלב שלי דופק מהר', source: 'אין שתיים כשאנחנו יחד' },
  { text: 'אין שתיים כשאנחנו יחד, הכל נעלם מסביב', source: 'אין שתיים כשאנחנו יחד' },
  { text: "just don't forget to breathe", source: 'אין שתיים כשאנחנו יחד' },
  { text: 'לפעמים אתה רואה מישהי פעם אחת, ולא מבין למה הלב שלך זז מילימטר', source: 'שיר ללא פזמון' },
  { text: 'על אהבה — פשוט לא מוותרים', source: 'שיר ללא פזמון' },
  { text: 'שאני זה שאדביק, שאתקן, שלא ארפה, עד שהיא תהיה אשתי', source: 'שיר ללא פזמון' },
  // TODO(Michael): replace these placeholders with lines from your poems.
  { text: 'כאן יופיע שיר קצר שלך — שלח לי ואחליף', source: 'בקרוב' },
  { text: 'עוד מקום שמור לשורה מהמחברת שלך', source: 'בקרוב' },
  { text: 'מילים מהחיים, שהופכות לשירים', source: 'מיכאל אליפאייר' },
  { text: 'שלושה שירים. שלושה שבועות. סיפור אחד.', source: 'מיכאל אליפאייר' },
];
