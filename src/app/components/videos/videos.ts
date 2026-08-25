import { Component } from '@angular/core';

interface VideoItem {
  thumb: string;
  title: string;
  downloadHref: string;
}

@Component({
  selector: 'app-videos',
  imports: [],
  templateUrl: './videos.html',
  styleUrl: './videos.css',
})
export class Videos {
  protected readonly videos: VideoItem[] = [
    { thumb: 'https://picsum.photos/seed/cangaia-video-1/500/350', title: 'Cavalgada 2025 — Parte 01', downloadHref: '#' },
    { thumb: 'https://picsum.photos/seed/cangaia-video-2/500/350', title: 'Cavalgada 2025 — Parte 02', downloadHref: '#' },
    { thumb: 'https://picsum.photos/seed/cangaia-video-3/500/350', title: 'Cavalgada 2025 — Parte 03', downloadHref: '#' },
  ];
}
