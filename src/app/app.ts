import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';
import { Stats } from './components/stats/stats';
import { About } from './components/about/about';
import { Schedule } from './components/schedule/schedule';
import { Gallery } from './components/gallery/gallery';
import { Videos } from './components/videos/videos';
import { Sponsors } from './components/sponsors/sponsors';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [Header, Hero, Stats, About, Schedule, Gallery, Videos, Sponsors, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
