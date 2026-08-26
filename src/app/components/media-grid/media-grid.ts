import { Component, HostListener, computed, input, signal } from '@angular/core';
import { MediaItem } from '../../shared/media';

@Component({
  selector: 'app-media-grid',
  imports: [],
  templateUrl: './media-grid.html',
  styleUrl: './media-grid.css',
})
export class MediaGrid {
  readonly kind = input.required<'foto' | 'video'>();
  readonly items = input<MediaItem[]>([]);
  readonly loading = input(false);

  protected readonly selected = signal<ReadonlySet<string>>(new Set());
  protected readonly lightboxItem = signal<MediaItem | null>(null);

  protected readonly selectedCount = computed(() => this.selected().size);
  protected readonly allSelected = computed(
    () => this.items().length > 0 && this.selected().size === this.items().length,
  );

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.closeLightbox();
  }

  protected isSelected(item: MediaItem): boolean {
    return this.selected().has(item.url);
  }

  protected toggleSelected(item: MediaItem): void {
    const next = new Set(this.selected());
    if (!next.delete(item.url)) {
      next.add(item.url);
    }
    this.selected.set(next);
  }

  protected toggleSelectAll(): void {
    this.selected.set(this.allSelected() ? new Set() : new Set(this.items().map((item) => item.url)));
  }

  protected openLightbox(item: MediaItem): void {
    this.lightboxItem.set(item);
  }

  protected closeLightbox(): void {
    this.lightboxItem.set(null);
  }

  protected downloadOne(item: MediaItem): void {
    this.triggerDownload(item);
  }

  /** Baixa cada arquivo selecionado individualmente, com um pequeno intervalo entre eles. */
  protected downloadSelected(): void {
    const chosen = this.items().filter((item) => this.selected().has(item.url));
    chosen.forEach((item, index) => setTimeout(() => this.triggerDownload(item), index * 400));
  }

  private triggerDownload(item: MediaItem): void {
    const link = document.createElement('a');
    link.href = item.url;
    link.download = item.name;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  protected formatSize(bytes: number): string {
    if (!bytes) return '';
    const units = ['B', 'KB', 'MB', 'GB'];
    let value = bytes;
    let unitIndex = 0;
    while (value >= 1024 && unitIndex < units.length - 1) {
      value /= 1024;
      unitIndex++;
    }
    return `${value.toFixed(unitIndex > 0 ? 1 : 0)} ${units[unitIndex]}`;
  }
}
