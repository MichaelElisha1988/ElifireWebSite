import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { YoutubePipe } from '../../shared/commponents/pipes/safePipe.pipe';
import { TRANSLATED_SONGS, TranslatedSong } from '../../data/translations';
import { SONG_CHORDS, ChordLine, ChordWord, SongChords } from '../../data/chords';

type Song = TranslatedSong;

interface UpcomingSingle {
  title: string;
  releaseDate: string;
  cover: string;
  tagline: string;
  slug?: string;
}

@Component({
  selector: 'app-songs',
  standalone: true,
  imports: [CommonModule, FormsModule, YoutubePipe],
  templateUrl: './songs.component.html',
  styleUrl: './songs.component.scss',
})
export class SongsComponent {
  private readonly router = inject(Router);

  readonly upcoming: UpcomingSingle[] = [
    {
      title: 'אין שתיים כשאנחנו יחד',
      releaseDate: '29.12.2026',
      cover: 'assets/singles/ein-shtaim.jpg',
      tagline: 'על הריצה אליה, כשהעולם כולו שותק',
    },
    {
      title: 'שיר ללא פזמון',
      releaseDate: '5.1.2027',
      cover: 'assets/singles/shir-lelo-pizmon.jpg',
      tagline: 'על אהבה שחיכתה שנים כדי לחזור',
    },
  ];

  readonly songs: Song[] = TRANSLATED_SONGS;

  readonly spotifyArtistUrl =
    'https://open.spotify.com/artist/6B22uFw42ksGhiQfCROy8n';

  /** Singles already out on Spotify. */
  readonly released = [
    {
      title: 'שיר של אבא',
      cover: 'assets/singles/shir-shel-aba.jpg',
      note: 'על הלילות השקטים ליד המיטה של הילדים · יצא 22.12.2026',
      spotifyUrl: 'https://open.spotify.com/track/7LjPKzGvumHgJ3uUlU31wD',
      youtubeUrl: 'https://www.youtube.com/watch?v=019Vkgeg5lE',
      slug: 'shir-shel-aba',
    },
    {
      title: 'עד שאשבר',
      cover: 'assets/singles/ad-sheishbar.jpg',
      note: 'הסינגל שעבר 10,000 צפיות ביוטיוב',
      spotifyUrl: 'https://open.spotify.com/track/25VqRRaV8U5G3hGu6eXc70',
      youtubeUrl: 'https://www.youtube.com/watch?v=2kroXbXTkGg',
      slug: 'ad-sheishbar',
    },
    {
      title: 'גבולות',
      cover: 'assets/singles/gvulot.jpg',
      note: 'סינגל קודם, זמין להאזנה',
      spotifyUrl: 'https://open.spotify.com/track/0Zk7SBJbBGaC5HRVMDEpGT',
      youtubeUrl: 'https://www.youtube.com/watch?v=QwaNk2XGb-E',
      slug: 'gvulot',
    },
  ];

  openChords: string | null = null;

  chordsFor(slug?: string): SongChords | null {
    return slug ? SONG_CHORDS[slug] ?? null : null;
  }

  toggleChords(slug?: string): void {
    if (!slug) return;
    this.openChords = this.openChords === slug ? null : slug;
  }

  progOf(line: ChordLine): string | null {
    return Array.isArray(line) ? null : line.prog;
  }

  wordsOf(line: ChordLine): ChordWord[] {
    return Array.isArray(line) ? line : [];
  }

  query = '';
  playingId: string | null = null;

  get filtered(): Song[] {
    const q = this.query.trim();
    if (!q) return this.songs;
    return this.songs.filter((s) => s.title.includes(q));
  }

  thumb(song: Song): string {
    return `assets/songs/${song.videoId}.jpg`;
  }

  embedUrl(song: Song): string {
    return `https://www.youtube.com/embed/${song.videoId}?autoplay=1&rel=0`;
  }

  play(song: Song): void {
    this.playingId = song.videoId;
  }

  navTo(route: string): void {
    this.router.navigate([route]);
  }
}
