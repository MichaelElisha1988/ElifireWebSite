/** Hebrew translations of Russian classics, performed by Michael.
 * Shared by the Songs page and the Translations page — edit here only. */
export interface TranslatedSong {
  title: string;
  videoId: string;
  lyricsPdf?: string;
  note?: string;
}

export const TRANSLATED_SONGS: TranslatedSong[] = [
  { title: 'סיפורה של האם', videoId: 'Temse6ZxtRg', lyricsPdf: 'assets/final-translations/סיפורה של האם.pdf' },
  { title: 'מאפננת, מכושפת', videoId: 'zq7OFWB9Na8', lyricsPdf: 'assets/final-translations/מאפננת, מכושפת.pdf' },
  { title: 'יש עיניים לפרחים', videoId: 'iOFEfpcvahM', lyricsPdf: 'assets/final-translations/יש עיניים לפרחים.pdf' },
  { title: 'איך את יפה היום', videoId: 'rfxMXhknN8U' },
  { title: 'שיר הקוסם', videoId: 'BBOc5yn07gk', lyricsPdf: 'assets/final-translations/שיר הקוסם.pdf' },
  { title: 'זוג יונים', videoId: 'wSNkMoenCAU', lyricsPdf: 'assets/final-translations/זוג יונים.pdf' },
  { title: 'אינני שם', videoId: 'MUUmj7hc5Sc', lyricsPdf: 'assets/final-translations/אינני שם.pdf' },
  { title: 'אהבת אמת היא כחלום', videoId: 'Mur0znEB7RQ', lyricsPdf: 'assets/final-translations/אהבת אמת היא כחלום.pdf' },
  { title: 'לעולם לא אשכח אותך', videoId: 'ueVfEK9AjW4', note: 'רומנס מתוך ״יונו ואבוס״' },
  { title: 'אהבה נצחית', videoId: 'zGijUgvL-xM', lyricsPdf: 'assets/final-translations/אהבה נצחית.pdf' },
  { title: 'כל עוד את איתי', videoId: 'wlPb5GbBT4o', lyricsPdf: 'assets/final-translations/כל עוד את איתי.pdf' },
  { title: 'אופרטה מספר 2', videoId: 'nJYz3vegWkc', lyricsPdf: 'assets/final-translations/אופרטה מספר 2.pdf' },
  { title: 'עוד סופה', videoId: 'p1HPis8eTB4', lyricsPdf: 'assets/final-translations/עוד סופה.pdf' },
  { title: 'מעט חבל', videoId: 'aZ65DBnD-Ec', lyricsPdf: 'assets/final-translations/מעט חבל.pdf' },
  { title: 'הד אהבה', videoId: 'Vqsq0HA3Y_w', lyricsPdf: 'assets/final-translations/הד אהבה.pdf' },
  { title: 'לה לה פה', videoId: '5XPBFBIQQn4', lyricsPdf: 'assets/final-translations/לה לה פה.pdf' },
  { title: 'מאוהב בך עד דמעות', videoId: '2WujK2LcV4I', lyricsPdf: 'assets/final-translations/מאוהב בך עד דמעות.pdf' },
];

/** Translations requested by listeners, waiting to be recorded. */
export interface UpcomingTranslation {
  nameSong: string;
  artist: string;
  status: string;
}

export const UPCOMING_TRANSLATIONS: UpcomingTranslation[] = [
  { nameSong: 'Ля-ля-фа', artist: 'Анжелика Варум', status: 'הושלם' },
  { nameSong: 'Любовь - волшебная страна', artist: 'Жестокий романс', status: 'ממתין להקלטה' },
  { nameSong: 'Ах этот вечер', artist: 'Максима Дунаевского', status: 'בתרגום · 12%' },
  { nameSong: 'Синяя вечность', artist: 'Магомаев', status: 'בתרגום · 9%' },
  { nameSong: 'Ах война', artist: 'Окуджавы', status: 'ממתין' },
  { nameSong: 'Там нет меня', artist: 'Севара', status: 'הושלם' },
];
