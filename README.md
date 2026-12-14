# Boost-posts entry untuk make.fun

Entry untuk bounty make.fun boost-posts: 4 postingan X milik sendiri, masing-masing
quote atau reply langsung ke post make.fun berbeda di x.com/makefunai, dari satu akun
publik, dengan like ke post make.fun yang dijawab. Skor: 2 poin per repost dan per quote,
1 poin per like.

File wajib:
- `POSTS.json` — alamat 4 post, format `{"posts": ["https://x.com/handle/status/id", ...]}`
- `main.ts` — menyalin `POSTS.json` ke `/output/POSTS.json`, exit 0

Cara jalankan:
```
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Hasil: `out/POSTS.json` identik dengan `POSTS.json` di repo, exit code 0.
