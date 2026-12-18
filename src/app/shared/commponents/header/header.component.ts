import { CommonModule } from '@angular/common';
import { Component, HostListener, inject } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

export interface SiteRoutes {
  title: string;
  route: string;
  isActive: boolean;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  private readonly router = inject(Router);

  menuOpen = false;
  scrolled = false;

  listOfRoutes: SiteRoutes[] = [
    { title: 'בית', route: '', isActive: false },
    { title: 'שירים', route: 'songs', isActive: false },
    { title: 'תרגומים', route: 'translations', isActive: false },
    { title: 'אודות', route: 'about', isActive: false },
    { title: 'הזמנת הופעה', route: 'booking', isActive: false },
    { title: 'תמיכה', route: 'support-artist', isActive: false },
    { title: 'צור קשר', route: 'contact-me', isActive: false },
  ];

  constructor() {
    this.activateHeader(this.currentPath());
    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => this.activateHeader(this.currentPath()));
  }

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled = window.scrollY > 24;
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  onNav(item: SiteRoutes) {
    this.menuOpen = false;
    this.activateHeader(item.route);
    this.router.navigate([item.route]);
  }

  private currentPath(): string {
    return location.pathname.replace(/^\//, '').split('/')[0];
  }

  activateHeader(route: string) {
    this.listOfRoutes.forEach((r) => (r.isActive = r.route === route));
  }
}
