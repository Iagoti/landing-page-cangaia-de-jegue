import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface GalleryImage {
  src: string;
  alt: string;
}

@Component({
  selector: 'app-gallery',
  imports: [RouterLink],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
export class Gallery {
  protected readonly galleryImages: GalleryImage[] = [
    { src: 'https://picsum.photos/seed/cangaia-galeria-1/500/500', alt: 'Cavaleiros em fila durante a cavalgada' },
    { src: 'https://picsum.photos/seed/cangaia-galeria-2/500/500', alt: 'Criança participando da cavalgada' },
    { src: 'https://picsum.photos/seed/cangaia-galeria-3/500/500', alt: 'Vista aérea do cortejo de cavalgada' },
    { src: 'https://picsum.photos/seed/cangaia-galeria-4/500/500', alt: 'Participante com camisa oficial do evento' },
    { src: 'https://picsum.photos/seed/cangaia-galeria-5/500/500', alt: 'Amigos reunidos na cavalgada' },
  ];
}
