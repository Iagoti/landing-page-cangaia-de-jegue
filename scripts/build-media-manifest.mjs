#!/usr/bin/env node
// Varre as pastas de mídia e gera um manifest.json para cada uma, listando os
// arquivos encontrados. As páginas /videos e /fotos leem esse manifest para
// exibir a listagem — basta soltar arquivos na pasta e rodar `npm start` /
// `npm run build` (isso roda automaticamente via pre-hooks) ou
// `npm run media:manifest` para atualizar a lista.
//
// public/media/fotos/          → um manifest.json só, sem categoria
// public/media/videos/<cat>/   → um manifest.json único em videos/, com cada
//                                item marcado com a categoria (plataforma/festa)
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = fileURLToPath(new URL('..', import.meta.url));
const mediaDir = join(rootDir, 'public', 'media');

const PHOTO_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif'];
const VIDEO_EXTENSIONS = ['.mp4', '.webm', '.mov', '.m4v', '.ogv'];
const VIDEO_CATEGORIES = ['plataforma', 'festa'];

function listMediaFiles(dir, extensions) {
  try {
    return readdirSync(dir).filter((name) => extensions.includes(extname(name).toLowerCase()));
  } catch {
    return null;
  }
}

function buildItem(dir, name, url) {
  const { size, mtimeMs } = statSync(join(dir, name));
  return { name, url, size, updatedAt: Math.round(mtimeMs) };
}

// --- Fotos: pasta única, sem categoria ---
{
  const dir = join(mediaDir, 'fotos');
  const files = listMediaFiles(dir, PHOTO_EXTENSIONS);
  if (files === null) {
    console.warn(`[media-manifest] pasta não encontrada, pulando: ${dir}`);
  } else {
    const items = files
      .map((name) => buildItem(dir, name, `/media/fotos/${name}`))
      .sort((a, b) => b.updatedAt - a.updatedAt);
    writeFileSync(join(dir, 'manifest.json'), JSON.stringify(items, null, 2) + '\n');
    console.log(`[media-manifest] fotos: ${items.length} arquivo(s) listado(s).`);
  }
}

// --- Vídeos: uma subpasta por categoria (plataforma/, festa/) ---
{
  const videosDir = join(mediaDir, 'videos');
  const items = [];
  for (const category of VIDEO_CATEGORIES) {
    const dir = join(videosDir, category);
    const files = listMediaFiles(dir, VIDEO_EXTENSIONS);
    if (files === null) {
      console.warn(`[media-manifest] pasta não encontrada, pulando: ${dir}`);
      continue;
    }
    for (const name of files) {
      items.push({ ...buildItem(dir, name, `/media/videos/${category}/${name}`), category });
    }
  }
  items.sort((a, b) => b.updatedAt - a.updatedAt);
  writeFileSync(join(videosDir, 'manifest.json'), JSON.stringify(items, null, 2) + '\n');
  console.log(`[media-manifest] videos: ${items.length} arquivo(s) listado(s) (plataforma + festa).`);
}
