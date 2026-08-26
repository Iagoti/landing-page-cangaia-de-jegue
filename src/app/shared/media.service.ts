import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, of } from 'rxjs';
import { MediaFolder, MediaItem } from './media';

@Injectable({ providedIn: 'root' })
export class MediaService {
  private readonly http = inject(HttpClient);

  /** Lista os arquivos de public/media/<folder>, a partir do manifest.json gerado no build. */
  list(folder: MediaFolder): Observable<MediaItem[]> {
    return this.http.get<MediaItem[]>(`/media/${folder}/manifest.json`).pipe(
      catchError(() => of([])),
    );
  }
}
