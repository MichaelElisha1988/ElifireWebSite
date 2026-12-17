import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  private readonly router = inject(Router);
  current = 'eng';

  constructor() {
    const seg = this.router.url.split('/').pop();
    if (seg === 'heb' || seg === 'rus' || seg === 'eng') this.current = seg;
  }

  switchLan(lan: string) {
    this.current = lan;
    this.router.navigate([`about/${lan}`]);
  }
}
