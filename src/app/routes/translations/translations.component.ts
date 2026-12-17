import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { YoutubePipe } from '../../shared/commponents/pipes/safePipe.pipe';
import {
  TRANSLATED_SONGS,
  TranslatedSong,
  UPCOMING_TRANSLATIONS,
} from '../../data/translations';

@Component({
  selector: 'app-translations',
  standalone: true,
  imports: [CommonModule, FormsModule, YoutubePipe],
  templateUrl: './translations.component.html',
  styleUrl: './translations.component.scss',
})
export class TranslationsComponent {
  readonly songs = TRANSLATED_SONGS;
  readonly upcoming = UPCOMING_TRANSLATIONS;

  query = '';
  playingId: string | null = null;

  reqSong = '';
  reqArtist = '';
  reqName = '';
  reqMessage = '';
  submitted = false;

  get filtered(): TranslatedSong[] {
    const q = this.query.trim();
    if (!q) return this.songs;
    return this.songs.filter((s) => s.title.includes(q));
  }

  thumb(song: TranslatedSong): string {
    return `assets/songs/${song.videoId}.jpg`;
  }

  embedUrl(song: TranslatedSong): string {
    return `https://www.youtube.com/embed/${song.videoId}?autoplay=1&rel=0`;
  }

  play(song: TranslatedSong): void {
    this.playingId = song.videoId;
  }

  get mailtoUrl(): string {
    const subject = `בקשת תרגום: ${this.reqSong.trim()}`;
    const lines = [
      `שם השיר: ${this.reqSong.trim()}`,
      this.reqArtist.trim() ? `אמן מקורי: ${this.reqArtist.trim()}` : '',
      this.reqName.trim() ? `שם המבקש/ת: ${this.reqName.trim()}` : '',
      this.reqMessage.trim() ? `\n${this.reqMessage.trim()}` : '',
    ].filter(Boolean);
    return (
      'mailto:mishaelifire@gmail.com?subject=' +
      encodeURIComponent(subject) +
      '&body=' +
      encodeURIComponent(lines.join('\n'))
    );
  }

  sendRequest(): void {
    if (!this.reqSong.trim()) return;
    this.submitted = true;
    window.location.href = this.mailtoUrl;
  }
}
