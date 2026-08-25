import { Component } from '@angular/core';

interface Sponsor {
  name: string;
  icon: string;
}

@Component({
  selector: 'app-sponsors',
  imports: [],
  templateUrl: './sponsors.html',
  styleUrl: './sponsors.css',
})
export class Sponsors {
  protected readonly sponsors: Sponsor[] = [
    { name: 'Agro Forte', icon: '🌿' },
    { name: 'Posto Cangaia', icon: '💧' },
    { name: 'Sertão Supermercados', icon: '🛒' },
    { name: 'Farmácia Vida & Saúde', icon: '➕' },
    { name: 'Constrular', icon: '🏠' },
  ];
}
