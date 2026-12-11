# GoSong — Landing page

Landing page em React e JavaScript, com Vite, Tailwind CSS 4 e ESLint. Toda a estilização usa utilitários Tailwind; `src/index.css` contém somente a importação do framework.

## Desenvolvimento

```sh
npm install
npm run dev
```

## Verificação e produção

```sh
npm run lint
npm run build
npm run preview
```

O build estático é gerado em `dist/`. A base `/gosong/` corresponde ao site https://th23dev.github.io/gosong/. O workflow `.github/workflows/deploy.yml` verifica e publica automaticamente os pushes na branch `main`.

## Conteúdo e downloads

- As capturas em `src/assets/` são importadas pelo Vite com nomes versionados, vêm do guia visual do GoSong e contêm dados demonstrativos.
- O APK 2.1.0 em `public/downloads/` foi copiado do build release local do app; não é recompilado pelo site.
- Os botões de download entregam o APK diretamente, sem depender de uma release no GitHub.
- Para trocar o APK, atualize o arquivo e os dados de versão, tamanho e compatibilidade em `src/App.jsx`.
- O rodapé credita Raffael Thauã e GoEngine e segue a composição do projeto local da empresa.
- O endereço padrão da empresa é o site publicado no GitHub Pages, `https://th23dev.github.io/goengine/`. Para publicação, defina `VITE_GOENGINE_URL` com a URL pública antes do build. Veja `.env.example`.
- As fontes Manrope e DM Sans são carregadas do Google Fonts, com fallback local sans-serif.

## Referências

- App: https://github.com/th23dev/gosong_apk
- Layout: referência visual fornecida no briefing, adaptada à paleta do app, com azul, preto e branco predominantes e rosa apenas nos detalhes.
