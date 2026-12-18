import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { BOOKING_EMAIL, WHATSAPP_NUMBER } from '../../data/booking';

interface Offering {
  icon: string;
  title: string;
  text: string;
}

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './booking.component.html',
  styleUrl: './booking.component.scss',
})
export class BookingComponent {
  readonly offerings: Offering[] = [
    {
      icon: '🎩',
      title: 'הופעת קברט / ערב שירה',
      text: 'ערב בסגנון הקברט — שירים מקוריים, תרגומים לקלאסיקות וסיפורים מהחיים, באווירה אינטימית של מועדון עם וילון אדום.',
    },
    {
      icon: '🥂',
      title: 'אירועים פרטיים',
      text: 'יום הולדת, ערב חברים או אירוע משפחתי — הופעה חיה שמותאמת לאנשים ולרגע, עם שירים שנוגעים בלב.',
    },
    {
      icon: '🎤',
      title: 'שירי בקשה ותרגומים בהזמנה',
      text: 'יש שיר שאתם אוהבים ורוצים לשמוע בעברית? אפשר להזמין תרגום וביצוע אישי, כמו הקלאסיקות הרוסיות שכבר תרגמתי.',
    },
    {
      icon: '📱',
      title: 'הופעות בלייב ברשתות',
      text: 'לייבים שבהם אני שר שירים לפי בקשת הקהל — אפשר לתאם לייב מיוחד לעוקבים, לקהילה או לאירוע מקוון.',
    },
  ];

  name = '';
  eventType = '';
  date = '';
  message = '';
  submitted = false;

  get hasWhatsapp(): boolean {
    return WHATSAPP_NUMBER.trim().length > 0;
  }

  private get composedMessage(): string {
    const lines = [
      'שלום מיכאל, אשמח לפרטים על הזמנת הופעה',
      this.name.trim() ? `שם: ${this.name.trim()}` : '',
      this.eventType.trim() ? `סוג האירוע: ${this.eventType.trim()}` : '',
      this.date.trim() ? `תאריך משוער: ${this.date.trim()}` : '',
      this.message.trim() ? `\n${this.message.trim()}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  }

  get whatsappUrl(): string {
    return (
      `https://wa.me/${WHATSAPP_NUMBER.trim()}?text=` +
      encodeURIComponent(this.composedMessage)
    );
  }

  get mailtoUrl(): string {
    const subject = 'הזמנת הופעה — מיכאל אליפאייר';
    return (
      `mailto:${BOOKING_EMAIL}?subject=` +
      encodeURIComponent(subject) +
      '&body=' +
      encodeURIComponent(this.composedMessage)
    );
  }

  send(): void {
    this.submitted = true;
    window.location.href = this.hasWhatsapp ? this.whatsappUrl : this.mailtoUrl;
  }
}
