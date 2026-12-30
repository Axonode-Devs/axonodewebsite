# Axonode uygulaması (`/app`)

Startupların sosyal medyası. Tanıtım sitesinden ayrı bir Nuxt layer'ı; uygulamaya ait her şey bu klasörde durur.

| Klasör | İçerik |
|---|---|
| `pages/app/` | Rotalar. `pages/app/messages.vue` → `/app/messages` |
| `layouts/app.vue` | Uygulama iskeleti. Site navbar'ı ve footer'ı burada yok |
| `components/app/` | Component'ler. `app/feed/Post.vue` → `<AppFeedPost>` |
| `composables/` | Durum ve iş mantığı (`useAppFeed`) |
| `types/` | Veri tipleri |
| `data/` | Örnek veri. API gelince silinecek |
| `i18n/locales/` | Çeviriler, hepsi `app` anahtarının altında |
| `assets/app.css` | Yalnızca uygulamada geçerli genel stiller |

- Yeni sayfada `definePageMeta({ layout: 'app', appTitle: 'app.<sayfa>.title' })` yaz. `layout` olmazsa site navbar'ı görünür; `appTitle` üst bardaki başlıktır.
- Boşluk ve radius: [docs/spacing.md](../../docs/spacing.md).
- `~` kök projeyi gösterir. Layer içindeki dosyaları göreli yolla import et.
