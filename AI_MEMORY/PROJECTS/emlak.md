# Proje: Portföy Avcısı (emlak)

## Amaç
Sahibinden emlak ilanı için lead/portföy takip paneli + Tampermonkey eklentisi.
Bot değildir; yalnızca kullanıcının açık sayfasında görünen ilanları okur.

## Hedef (2027-01-01 güncel)
SaaS benzeri, Supabase tabanlı **ortak web panel** (website): çok kullanıcı,
admin/üye rolleri, herkes browser'dan aynı veriye bağlanır. Barındırma: GitHub Pages.
Şimdi tek emlak ofisi (3-4 kişi); ileride multi-tenant (farklı firmalar).
Veri kaybı yok — tüm silme işlemleri soft delete (arşivleme).
Tampermonkey yalnızca Sahibinden'den ilan çekmek için.

## Teknik Mimari
| Bileşen | Yeri | İşlev |
|---|---|---|
| Web panel | `index.html`, `styles.css`, `app.js` | Arama, filtre, ilan yönetimi, AI görselleri |
| Sunucu | `server.js` | Port 8000, veri `data/state.json` |
| Tampermonkey | `portfoy-avcisi.user.js` | Sahibinden sayfasından ilan kartlarını panele taşır |
| Yardımcı | `sahibinden-aktarici.js` | Veri aktarma yardımcısı |
| Windows | `baslat.bat` | Sunucu + panel başlatır |

## Çalıştırma
```bash
node server.js   # http://localhost:8000
```
Eklenti kurulumu: Drive'taki README.

## Dosya/Klasör Yapısı
- (Dosyalar Drive'tan repo'ya taşınınca burada güncellenecek.)

## Mevcut Özellikler
- Panel akış: Arama & Filtreler → İlan aktar → Günlük Kontrol → Aranacaklar kuyruğu → AI Görselleri.

## Tamamlanan İşler
- Hafıza sistemi kurulumu (2027-01-01).

## Çözülen Sorunlar
- (Eklenenler)

## Devam Eden Sorunlar
- `portfoy-takip` panel kopyası ile ana proje birleştirilmedi.

## Alınan Kararlar
- Tek canonical kopya (bkz. DECISIONS.md 2027-01-01).

## Sonraki Adımlar
1. Drive dosyalarını repo'ya taşı.
2. Panel dosyalarını birleştir.
3. `data/state.json` veri yapısı onayı.
