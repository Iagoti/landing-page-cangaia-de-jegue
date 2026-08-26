import { Component } from '@angular/core';
import { About } from '../../components/about/about';
import { Gallery } from '../../components/gallery/gallery';
import { Hero } from '../../components/hero/hero';
import { Schedule } from '../../components/schedule/schedule';
import { Sponsors } from '../../components/sponsors/sponsors';
import { Stats } from '../../components/stats/stats';
import { Videos } from '../../components/videos/videos';

@Component({
  selector: 'app-home-page',
  imports: [Hero, Stats, About, Schedule, Gallery, Videos, Sponsors],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {}
