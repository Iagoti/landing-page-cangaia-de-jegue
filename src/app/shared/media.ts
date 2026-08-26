export type VideoCategory = 'plataforma' | 'festa';

export interface MediaItem {
  name: string;
  url: string;
  size: number;
  updatedAt?: number;
  /** Só existe nos itens de vídeo — indica em qual das subpastas o arquivo está. */
  category?: VideoCategory;
}

export type MediaFolder = 'videos' | 'fotos';

export const VIDEO_CATEGORIES: { id: VideoCategory; label: string }[] = [
  { id: 'plataforma', label: 'Plataforma' },
  { id: 'festa', label: 'Festa' },
];
