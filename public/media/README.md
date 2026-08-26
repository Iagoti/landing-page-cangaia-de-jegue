# Vídeos e fotos

Coloque os arquivos direto nestas pastas:

- `videos/plataforma/` — vídeos da categoria **Plataforma**
- `videos/festa/` — vídeos da categoria **Festa**
- `fotos/` — fotos (sem categoria)

Extensões aceitas: vídeos `.mp4`, `.webm`, `.mov`, `.m4v`, `.ogv`; fotos `.jpg`,
`.jpeg`, `.png`, `.webp`, `.gif`, `.avif`.

Não precisa editar nada além disso: ao rodar `npm start` (dev) ou `npm run build`
(produção), a listagem (`manifest.json`) é gerada automaticamente a partir do
que estiver aqui dentro. A página `/videos` mostra "Plataforma" e "Festa" como
duas listas separadas; `/fotos` lista tudo o que estiver em `fotos/`.

Se quiser atualizar a listagem sem reiniciar o servidor, rode:

```
npm run media:manifest
```

e recarregue a página no navegador.
