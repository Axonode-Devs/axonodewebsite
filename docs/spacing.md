# Boşluk ve radius kılavuzu

`gap`, `margin`, `padding` ve `border-radius` için tek kaynak: [`assets/style.css`](../assets/style.css) başındaki token'lar. Bileşenlerde ham `px` / `rem` yazılmaz.

## Ölçek: 4px × Fibonacci

| Boşluk | Çarpan | Değer | Radius | Nerede |
|---|---|---|---|---|
| `--space-1` | 1 | 4px | `--round-1` | İkon-metin, başlık ile alt etiketi |
| `--space-2` | 2 | 8px | `--round-2` | Label ile input, chip içi |
| `--space-3` | 3 | 12px | `--round-3` | Liste öğeleri, kontrol dikey padding'i |
| `--space-4` | 5 | 20px | `--round-4` | Kart içi, kartlar arası, form alanları arası |
| `--space-5` | 8 | 32px | `--round-5` | Bir bölüm içindeki gruplar arası |
| `--space-6` | 13 | 52px | – | Bölüm üst/alt padding'i |
| `--space-7` | 21 | 84px | – | Büyük nefes payı |
| `--space-8` | 34 | 136px | – | Sabit navbar altındaki sayfa başlangıcı |

**Neden bu ölçek?**

- Ardışık adımların oranı altın orana (≈1,618) yaklaşır. Komşu iki değer her zaman gözle ayırt edilir, 14px mi 16px mi kararsızlığı olmaz.
- Fibonacci'de her sayı önceki ikisinin toplamıdır. Bu yüzden aşağıdaki iç içe köşe formülünün sonucu da ölçekte kalır.

## Kurallar

**1. Yakınlık.** Dış boşluk, iç boşluktan en az bir adım büyük olur: label-input `2` < alanlar arası `4` < gruplar arası `5` < bölüm `6`.

**2. İç içe köşeler.** `iç radius = dış radius − aradaki padding`

| Dış | Padding | İç |
|---|---|---|
| 32 | 20 | 12 |
| 20 | 12 | 8 |
| 12 | 8 | 4 |

Padding dış radius'a eşit veya ondan büyükse formül uygulanmaz; iç öğe kendi rolünün radius'unu alır.

**3. Radius role göre seçilir.**

| Öğe | Token |
|---|---|
| Buton, tek satırlık input, badge, chip | `--round-full` |
| Textarea, seçenek satırı | `--field-round` (12) |
| Uyarı kutusu, ikon karesi, dropdown | `--round-3` (12) |
| Tekrarlanan veya panel içindeki kart | `--card-round` (20) |
| Bağımsız büyük yüzey, renkli kart | `--panel-round` (32, mobil 20) |
| Avatar, nokta | `50%` |

**4. Mobil (≤768px).** Aşağıdaki rol token'ları kendiliğinden bir adım küçülür. Bileşene ayrıca mobil padding yazma.

| Rol | Masaüstü | Mobil |
|---|---|---|
| `--page-x` sayfa kenarı | 32 | 20 |
| `--page-top` navbar altı | 136 | 84 |
| `--section-y` bölüm | 52 | 32 |
| `--panel-y` / `--panel-x` | 52 / 32 | 32 / 20 |
| `--panel-round` | 32 | 20 |
| `--tray-pad` / `--tray-round` medya çerçevesi | 20 / 12 | 12 / 8 |

Sabit kalanlar: `--card-pad` 20, `--control-y` / `--control-x` 12 / 20.

**5. Bölümler arası.** Her bölüm `padding: var(--section-y) var(--page-x)` kullanır, bölümler arasına margin konmaz. İki bölüm arası böylece hep 104px (mobil 64px) olur.

## Yeni bir şey eklerken

1. Önce rol token'ı ara (`--panel-*`, `--card-*`, `--control-*`).
2. Yoksa `--space-*` içinden yakınlık kuralına göre seç.
3. İki adım arasında kaldıysan: öğeler ilişkiliyse küçüğü, ayrıysa büyüğü al.

```css
.my-card {
  padding: var(--card-pad);
  border-radius: var(--card-round);
  gap: var(--space-3);
}
```

**İstisnalar:** `0`, `auto`, `50%`, kelime arası `em` boşlukları ve kenarlık kalınlığı (ör. InfoCard'ın 2px çerçevesi). `width`, `height` ve `top/left` bu sistemin dışındadır.

**Kontrol** (yalnızca InfoCard'ın iki 2px satırı çıkmalı):

```bash
grep -rnE '^\s*(gap|margin[a-z-]*|padding[a-z-]*|border[a-z-]*radius)\s*:.*[0-9.]+(px|rem)\b' assets components pages --include=*.vue --include=*.css
```
