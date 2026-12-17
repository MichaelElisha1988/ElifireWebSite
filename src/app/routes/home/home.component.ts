import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DAILY_WORDS, DailyWord } from '../../data/daily-words';

export interface single {
  title: string;
  releaseDate: string;
  cover: string;
  tagline: string;
  // TODO(release day): replace with the real streaming link (Spotify/YouTube/Apple)
  // once the single is live; until then it points to the YouTube channel.
  listenUrl: string;
}

export interface translation {
  artist: string;
  fromWere: string;
  status: string;
  nameSong: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit, OnDestroy {
  private readonly router = inject(Router);
  private timer?: ReturnType<typeof setInterval>;
  private slideTimer?: ReturnType<typeof setInterval>;
  private sliderPaused = false;

  heroSlides = [
    { src: 'assets/hero/hero-1.jpg', position: '38% 28%' },
    { src: 'assets/hero/hero-2.jpg', position: '50% 30%' },
    { src: 'assets/hero/hero-3.jpg', position: '50% 30%' },
    { src: 'assets/hero/hero-4.jpg', position: '50% 30%' },
    { src: 'assets/hero/hero-5.jpg', position: '50% 30%' },
    { src: 'assets/hero/hero-6.jpg', position: '50% 35%' },
    { src: 'assets/hero/hero-7.jpg', position: '50% 30%' },
    { src: 'assets/hero/hero-8.jpg', position: '50% 30%' },
    { src: 'assets/hero/hero-9.jpg', position: '50% 30%' },
    { src: 'assets/hero/hero-10.jpg', position: '50% 30%' },
  ];
  activeSlide = 0;

  /** Rotates once per calendar day; see src/app/data/daily-words.ts */
  dailyWord: DailyWord = DAILY_WORDS[0];

  /** Countdown to the next single release (Israel time, midnight). */
  nextReleaseTitle = '';
  countdown = '';

  private readonly releaseSchedule = [
    { title: 'שיר של אבא', at: new Date('2026-12-22T00:00:00+02:00') },
    { title: 'אין שתיים כשאנחנו יחד', at: new Date('2026-12-29T00:00:00+02:00') },
    { title: 'שיר ללא פזמון', at: new Date('2027-01-05T00:00:00+02:00') },
  ];

  ngOnInit(): void {
    const now = new Date();
    const startOfYear = new Date(now.getFullYear(), 0, 0);
    const dayOfYear = Math.floor(
      (now.getTime() - startOfYear.getTime()) / 86_400_000
    );
    this.dailyWord = DAILY_WORDS[dayOfYear % DAILY_WORDS.length];
    this.updateCountdown();
    this.timer = setInterval(() => this.updateCountdown(), 1000);
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (!reducedMotion) {
      this.slideTimer = setInterval(() => {
        if (!this.sliderPaused) {
          this.activeSlide = (this.activeSlide + 1) % this.heroSlides.length;
        }
      }, 3000);
    }
  }

  ngOnDestroy(): void {
    if (this.timer) clearInterval(this.timer);
    if (this.slideTimer) clearInterval(this.slideTimer);
  }

  pauseSlider(): void {
    this.sliderPaused = true;
  }

  resumeSlider(): void {
    this.sliderPaused = false;
  }

  goToSlide(index: number): void {
    this.activeSlide = index;
  }

  private updateCountdown(): void {
    const now = Date.now();
    const next = this.releaseSchedule.find((r) => r.at.getTime() > now);
    if (!next) {
      this.nextReleaseTitle = '';
      this.countdown = 'כל שלושת השירים בחוץ';
      return;
    }
    this.nextReleaseTitle = next.title;
    const diff = next.at.getTime() - now;
    const days = Math.floor(diff / 86_400_000);
    const hours = Math.floor(diff / 3_600_000) % 24;
    const minutes = Math.floor(diff / 60_000) % 60;
    const seconds = Math.floor(diff / 1_000) % 60;
    const pad = (n: number) => String(n).padStart(2, '0');
    this.countdown = `${days} ימים · ${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  }

  navTo(route: string) {
    this.router.navigate([route]);
  }

  newSingles: single[] = [
    {
      title: 'שיר של אבא',
      releaseDate: '22.12.2026',
      cover: 'assets/singles/shir-shel-aba.jpg',
      tagline: 'על הלילות השקטים ליד המיטה של הילדים',
      listenUrl: 'https://www.youtube.com/@MichaelElifire',
    },
    {
      title: 'אין שתיים כשאנחנו יחד',
      releaseDate: '29.12.2026',
      cover: 'assets/singles/ein-shtaim.jpg',
      tagline: 'על הריצה אליה, כשהעולם כולו שותק',
      listenUrl: 'https://www.youtube.com/@MichaelElifire',
    },
    {
      title: 'שיר ללא פזמון',
      releaseDate: '5.1.2027',
      cover: 'assets/singles/shir-lelo-pizmon.jpg',
      tagline: 'על אהבה שחיכתה שנים כדי לחזור',
      listenUrl: 'https://www.youtube.com/@MichaelElifire',
    },
  ];

  translationsSongList: translation[] = [
    {
      artist: 'Анжелика Варум',
      fromWere: 'Direct Mail - Contact Me',
      status: 'waiting to record',
      nameSong: 'Ля-ля-фа',
    },
    {
      artist: 'Жестокий романс',
      fromWere: 'Facebook - Private Masseges',
      status: 'waiting to record',
      nameSong: 'Любовь - волшебная страна',
    },
    {
      artist: 'Максима Дунаевского',
      fromWere: 'Facebook - comments',
      status: 'starting translation - 12%',
      nameSong: 'Ах этот вечер',
    },
    {
      artist: 'Магомаев',
      fromWere: 'Facebook - comments',
      status: 'starting translation - 9%',
      nameSong: 'Синяя вечность',
    },
    {
      artist: 'Окуджавы',
      fromWere: 'Facebook - comments',
      status: 'panding',
      nameSong: 'Ах война',
    },
    {
      artist: 'Севара',
      fromWere: 'Facebook - comments',
      status: 'Done',
      nameSong: 'Там нет меня',
    },
  ];
}
