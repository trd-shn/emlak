# CORE — Hafıza Sistemi Mimarisi

## Amaç
Her yeni oturumda geçmişi unutmayan, kararları/taslaklıları/projeleri hatırlayan ajan hafızası.

## Mimari
- **Tek kaynak:** Hafıza = `AI_MEMORY/` altındaki Markdown dosyaları.
- **Yükleme ritüeli (oturum başlangıcı):** Her çalışma oturumunun başında şu okunulur:
  1. `CORE.md` (bu dosya)
  2. `RULES.md`
  3. `USER_PROFILE.md`
  4. `INDEX.md` → ilgili kayıtlar
  5. `ACTIVE_TASKS.md`
  6. Taleple ilişkili `PROJECTS/*.md`
  Tüm dosyayı baştan sona okumak zorunda değil; ilgili bölüm seçilir.
- **Kazanma:** Kullanıcıdan sürekli olarak sadece kalıcı/önemli bilgi alınır
  (tercih, talimat, karar, teknik çözüm, hedef, aktif görev, hata+çözüm).
- **Güncelleme:** Karar değişirse eskisine "GEÇERSIZEDİ" notu yazılır, yenisi eklenir.
  Tamamlanan görevler `ACTIVE_TASKS.md`'den çıkarılır, proje geçmişine yazılır.
  Kullanılmayan bilgiler `ARCHIVE/`'e taşınır.
- **Arama:** Önce `INDEX.md`, sonra ilgili dosya. Başlangıçta basit metin arama;
  dosya sayısı büyürse yalnızca *gerektiğinde* indeks eklenir.
- **Güvenlik:** Şifre/token/API anahtarı hafızaya yazılmaz. Silme/arşivleme dikkatli.

## Beklenmeler (Doğal Dil Komutları)
"Hafızana kaydet" / "Bunu unut" / "Hafızamda ne var?" / "Projelerimi göster" /
"Nerede kalmıştık?" / "Bu projeyi arşivle" / "Hafızayı güncelle"

## Otomatik Çalışma Limiti
Gerçek otomasyon yok: dosyaları otomatik okuyan bir zamanlayıcı yok.
Bu sistemde dosyaların okunması, her oturum başlangıcında yukarıdaki yükleme
ritüelini **manual olarak izleyen bir sözleşmedir**.
Çalışmayan bir fonksiyonel özellik olarak gösterilmez.
