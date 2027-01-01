# DECISIONS — Alınan Kararlar

## 2027-01-01
- **Hafıza sistemi kuruldu (AI_MEMORY/):** Markdown tabanlı, INDEX üzerinden arama.
  SQLite/anlamsal arama başlangıçta GEREKMİYOR — basitlik öncelik.
- **Deneme limiti 2** decided; sonra kullanıcı bildirimi. Yöntem onayı zorunlu.
- **Tek canonical kopya:** `portfoy-takip` panel dosyaları ana proje ile birleştirilecek;
  iki ayrı sürüm korunmayacak.
- **Otomatik oturum yükleme:** gerçek otomasyon yok; her oturum başlangıcında
  CORE/RULES/USER_PROFILE/INDEX/ACTIVE_TASKS dosyaları okunacak (ritüel, kapalı fonksiyon değil).
- Eski `docs/` dosyalarının içeriği hafıza sistemine taşındı (PROJECTS/emlak.md vb.).
- **Otomasyon:** Kullanıcıya yaptırılan iş yok; kurulum, commit/push, taşıma
  gibi rutin işler otomatik yapılır. Yalnızca büyük değişiklik/silme onay gerektirir.
- **GitHub canonical:** Tüm hafıza dosyaları ve önemli içerik GitHub'da tutulur;
  oturum kapanınca veya başka ZEKA'ya aktarınca kayıp olmaz.
- **2027-01-01 — SaaS dönüşümü:** Proje SaaS benzeri, Supabase tabanlı yapılacak.
  Veri kaybı yok — silme = arşivle (soft delete). Şimdiki kullanıcılar: tek emlak ofisi,
  3-4 kişi (admin + üye rolleri). ileriye yönelik multi-tenant (farklı firmalar) mimarisi.
- **2027-01-01 — Web panel karari:** Tampermonkey yerine **ortak web panel** (website)
  kullanilacak; herkes brauzerden baglanip ayni veriyi kullansin. Barintirma = **GitHub Pages**.
  Tampermonkey isareti yalnizca Sahibinden'den ilan cekmek icin kaliyor; veri Supabase'e gonderilecek.
- **2027-01-01 — SaaS starter:** Dennisonbertram/multi-tenant-saas-starter temeli
  (Next.js 15 + Postgres + built-in auth + multi-tenant) klonlandı, `saas-app/` adı altında
  ana repo'ya taşındı. Portföy paneli (İlanlar + Lead Takip) buna entegre edildi.
  Supabase DB yerine **yerel embedded Postgres** (pgserver) kullanılıyor — sandbox
  ağ kısıtlaması nedeniyle Supabase'e doğrudan bağlantı kapalı.
