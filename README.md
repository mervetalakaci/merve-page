# merve.page — Kişisel Site

`personal_portfolio_plan_updated.md` planının Astro ile hazırlanmış hâli. Statik
çıktı üretir, JavaScript framework'ü yoktur: sadece Astro + el yazımı CSS.

## Önizleme

**Home** — masaüstü

![Home sayfası](docs/preview/home.png)

**Home** — mobil

<img src="docs/preview/home-mobile.png" alt="Home sayfası, mobil görünüm" width="320" />

Diğer sayfalar: [About](docs/preview/about.png) · [Beyond Code](docs/preview/beyond-code.png) ·
[Contact](docs/preview/contact.png) · [About (mobil)](docs/preview/about-mobile.png)

## Sayfalar

| Sayfa | Adres | İçerik |
| --- | --- | --- |
| Home | `/` | Giriş, Currently Exploring, Selected Interests, Get in Touch |
| About | `/about/` | My Story (zaman çizelgesi), Technical Skills |
| Projects | `/projects/` | Geliştirdiklerim — şimdilik "yakında" durumu |
| Blog | `/blog/` | Yazılar — şimdilik boş |, Markdown tabanlı |
| Beyond Code | `/beyond-code/` | My Favorites (görselli kartlar) |
| Contact | `/contact/` | Bağlantılar, konum bilgisi |
| 404 | `/404.html` | Bulunamayan sayfalar |

Navigasyon sağdan açılan bir menü değil: altı bölüm her ekran boyutunda
sekme (tab) olarak görünür ve tıklanınca o sayfa açılır. Mobilde sekmeler
3×2 ızgaraya düşer, hiçbiri gizlenmez.

**Projects** ve **Blog** bilinçli olarak boş bırakıldı: ikisi de "yakında"
kartı gösteriyor. Projects'e mobil uygulama, web sitesi ve küçük araçlar;
Blog'a yazılar eklenecek. Yazı eklemek için `src/content/blog/` içine bir
`.md` dosyası koymak yeterli (blog sayfası dolu olduğunda listeden gösterir).

## Hızlı başlangıç

```bash
pnpm install        # bağımlılıklar
pnpm dev            # http://localhost:4321
pnpm build          # dist/ içine statik çıktı
pnpm preview        # build çıktısını önizle
pnpm check          # TypeScript/Astro tip kontrolü
```

### Bu makinede çalıştırma

Sistemde PATH üzerinde `node` yok. Proje içindeki `./.tools/bin/node` (yerel
çalışma için hazırlanmış kopya) ile şu şekilde çalıştırabilirsiniz:

```bash
./scripts/dev.sh          # dev sunucusu
./scripts/dev.sh build    # build
./scripts/dev.sh check    # tip kontrolü
```

Node 22+ kuruluysa normal `pnpm dev` komutları da çalışır.

## Klasör yapısı

```
src/
  data/            # tüm site metinleri (sayfa şablonlarına gömülü değil)
    site.ts        # isim, unvan, açıklama, menü, email/LinkedIn
    home.ts        # giriş paragrafları, Currently Exploring, ilgi alanları
    about.ts       # zaman çizelgesi, teknik yetenekler
    favorites.ts   # Beyond Code favorileri
  content/
    blog/*.md      # blog yazıları (Markdown + frontmatter)
  components/      # Header, Footer, Art (SVG çizimler), Icon, ContactLinks
  layouts/
    BaseLayout.astro
  pages/           # rotalar
  styles/global.css  # tasarım token'ları ve tüm stiller
  lib/art.ts       # kodla çizilmiş dekoratif görseller
public/            # favicon, og.png, statik dosyalar
```

## İçerik güncelleme

| Ne değişecek | Dosya |
| --- | --- |
| Email, LinkedIn adresleri | `src/data/site.ts` → `socials` |
| Site adresi (canonical + sitemap) | `astro.config.mjs` → `site` (`https://merve.page`) |
| Ana sayfa metinleri | `src/data/home.ts` |
| Zaman çizelgesi ve yetenekler | `src/data/about.ts` |
| Favoriler | `src/data/favorites.ts` |
| Renkler, tipografi, ikon ölçüleri | `src/styles/global.css` → `:root` ve ilgili bileşen blokları |

Metinlerin hiçbiri sayfa şablonlarının içinde değil; planın "Items to
Confirm" listesindeki değişiklikler tek dosyadan yapılabilir.

### Blog yazısı ekleme

Blog şu an boş: sayfa "yakında" kartı gösteriyor. `src/content/blog/` içine
bir `.md` dosyası koyduğunuzda liste otomatik olarak dolar:

```md
---
title: 'Yazı başlığı'
description: 'Listede görünecek tek cümlelik özet.'
date: 2026-12-01
tags: ['backend']
draft: false
---

Markdown içerik...
```

`draft: true` olan yazılar sadece `pnpm dev` sırasında görünür, build'e girmez.

### Görseller

Home ve Beyond Code'daki görseller fotoğraf değil; `src/lib/art.ts` içinde SVG
olarak çizilmiş, pastel gradyanlı yer tutucular. Gerçek fotoğraf kullanmak
istediğinizde:

1. Fotoğrafı `public/images/` altına koyun.
2. İlgili veri dosyasına `image: '/images/london.jpg'` alanı ekleyin.
3. Sayfada `<Art kind={...} />` yerine `<img src={...} alt={...} />` kullanın.

## Cloudflare Pages'e yayına alma

Site tamamen statik: sunucu, adapter veya veritabanı gerekmez. Astro yalnızca
`dist/` üretir, Cloudflare de onu CDN'den servis eder.

### Yol A — Git ile (önerilen)

Cloudflare binayı kendi sunucusunda yapar; yerel Node sürümüyle uğraşmazsın.

1. Projeyi bir Git deposuna koy (GitHub/GitLab):

   ```bash
   git init
   git add .
   git commit -m "Portfolio site"
   git branch -M main
   git remote add origin git@github.com:<kullanici>/<repo>.git
   git push -u origin main
   ```

2. Cloudflare panelinde **Workers & Pages → Create → Pages → Connect to Git**.
3. Depoyu seç ve derleme ayarlarını gir:

   | Alan | Değer |
   | --- | --- |
   | Framework preset | Astro |
   | Build command | `pnpm build` |
   | Build output directory | `dist` |
   | Node sürümü (env) | `NODE_VERSION = 22.23.4` |

   Astro 7, Node **22.23.4+** istiyor; `NODE_VERSION` bunu garanti eder.

4. **Deploy**. İlk build ~1 dakika sürer, site `https://<proje>.pages.dev`
   adresinde açılır.
5. **Custom Domains** sekmesinden kendi alan adını bağla (DNS Cloudflare'de
   değilse CNAME kaydı gerekir).

`main` dalına her push otomatik yeni sürüm yayınlar; diğer dallar preview
URL'i üretir.

### Yol B — Doğrudan yükleme (Git kullanmadan)

Build'i yerelde alıp yüklemek için:

```bash
./scripts/dev.sh build
pnpm dlx wrangler pages deploy dist --project-name merve-portfolio
```

İlk çalıştırmada tarayıcıdan Cloudflare hesabına giriş istenir. CI ortamında
`CLOUDFLARE_API_TOKEN` ve `CLOUDFLARE_ACCOUNT_ID` ortam değişkenleri kullanılır.

> Not: Bu makinede `node` PATH'te olmadığı için `wrangler` gibi araçlar
> `./.tools/bin/node` ile çalışmayabilir. En sorunsuz yol **Yol A**.

### Yayından önce

- `astro.config.mjs` içindeki `site` değerini gerçek adresle değiştir
  (`https://merve.dev` ya da `https://<proje>.pages.dev`). Canonical URL'ler ve
  sitemap bu değeri kullanıyor.
- `public/_headers` dosyası güvenlik başlıklarını ve `/_astro/*` için uzun
  önbelleği ayarlar; Cloudflare bunu otomatik okur.
- 404 sayfası `dist/404.html` olarak üretiliyor; Cloudflare Pages bunu
  bulunamayan yollarda kendisi servis eder.
- `robots.txt` ve `sitemap-index.xml` build sırasında üretilir.

## Diğer hosting seçenekleri

Statik çıktı olduğu için herhangi bir hosting yeterli:

- **Vercel / Netlify:** depoyu bağlayın, build komutu `pnpm build`, çıktı klasörü `dist`.
- **Cloudflare Pages:** aynı ayarlar.
- **GitHub Pages:** `astro.config.mjs` içinde `site` ve gerekirse `base` ayarlayın,
  `dist/` klasörünü yayınlayın.

Yayından önce `astro.config.mjs` içindeki `site` değerini gerçek alan adıyla
değiştirin; sitemap ve canonical URL'ler bu değeri kullanıyor.

## Yayın öncesi kontrol listesi

Planın 9. bölümünden:

- [ ] Profesyonel deneyim tarihleri ve unvanlar LinkedIn ile doğrulanacak
      (`src/data/about.ts`).
- [ ] Teknik yetenek listesi kesinleşecek (`src/data/about.ts`).
- [x] Gerçek email ve LinkedIn adresleri eklendi (`src/data/site.ts`).
- [ ] "My Favorites" için fotoğraf ve notlar seçilecek (`src/data/favorites.ts`).
- [ ] Featured Projects, hazır olduğunda eklenecek (şimdilik bilinçli olarak yok).
- [ ] `astro.config.mjs` içindeki `site` alan adı güncellenecek.

## Teknik notlar

- Astro 7, statik çıktı; istemci tarafında framework yok. Tek JavaScript
  parçası scroll durumu ve bölüm belirme animasyonu (~0.5 KB). Menü JS'i yok,
  çünkü sekmeler her zaman görünür.
- Yazı tipleri `@fontsource` ile kendi sunucudan geliyor (Google Fonts isteği yok).
- Fraunces (başlıklar) + Inter (metin); siyah-beyaz (monokrom) palet: kırık
  beyaz zemin, koyu metin, gri tonlar. Tüm renkler `:root` içinde CSS değişkeni
  (`--paper`, `--cream`, `--sand-*`, `--ink`, `--muted` …) — sıcak bir palete
  dönmek istersen yalnızca bu değerleri değiştirmen yeterli.
- Metin ve ikon ölçüleri kademeli (`clamp`) ve bilinçli olarak küçük tutuldu;
  global ölçek için `--font-*` ve punto değerleri `global.css` içinde.
- Erişilebilirlik: klavye odak halkaları, "Skip to content", `aria-current`
  menü durumu, `prefers-reduced-motion` desteği, dekoratif SVG'ler `aria-hidden`.
- `pnpm check` temiz: 0 hata, 0 uyarı.
