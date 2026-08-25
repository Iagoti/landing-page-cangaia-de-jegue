import { Component, signal } from '@angular/core';
import { NAV_LINKS } from '../../shared/nav-link';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  protected readonly navLinks = NAV_LINKS;
  protected readonly currentYear = new Date().getFullYear();
  protected readonly subscribed = signal(false);

  protected onSubscribe(event: Event): void {
    event.preventDefault();
    this.subscribed.set(true);
    (event.target as HTMLFormElement).reset();
  }
}
