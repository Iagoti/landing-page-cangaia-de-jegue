import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MediaGrid } from '../../components/media-grid/media-grid';
import { MediaItem } from '../../shared/media';
import { MediaService } from '../../shared/media.service';

@Component({
  selector: 'app-fotos-page',
  imports: [RouterLink, MediaGrid],
  templateUrl: './fotos-page.html',
  styleUrl: './fotos-page.css',
})
export class FotosPage implements OnInit {
  private readonly mediaService = inject(MediaService);

  protected readonly items = signal<MediaItem[]>([]);
  protected readonly loading = signal(true);

  ngOnInit(): void {
    this.mediaService.list('fotos').subscribe((items) => {
      this.items.set(items);
      this.loading.set(false);
    });
  }
}
