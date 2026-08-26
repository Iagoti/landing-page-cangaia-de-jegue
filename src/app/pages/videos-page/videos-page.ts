import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MediaGrid } from '../../components/media-grid/media-grid';
import { MediaItem, VIDEO_CATEGORIES, VideoCategory } from '../../shared/media';
import { MediaService } from '../../shared/media.service';

@Component({
  selector: 'app-videos-page',
  imports: [RouterLink, MediaGrid],
  templateUrl: './videos-page.html',
  styleUrl: './videos-page.css',
})
export class VideosPage implements OnInit {
  private readonly mediaService = inject(MediaService);

  protected readonly categories = VIDEO_CATEGORIES;

  protected readonly items = signal<MediaItem[]>([]);
  protected readonly loading = signal(true);
  protected readonly activeCategory = signal<VideoCategory>(VIDEO_CATEGORIES[0].id);

  protected readonly activeItems = computed(() =>
    this.items().filter((item) => item.category === this.activeCategory()),
  );

  ngOnInit(): void {
    this.mediaService.list('videos').subscribe((items) => {
      this.items.set(items);
      this.loading.set(false);
    });
  }

  protected selectCategory(category: VideoCategory): void {
    this.activeCategory.set(category);
  }

  protected countFor(category: VideoCategory): number {
    return this.items().filter((item) => item.category === category).length;
  }
}
