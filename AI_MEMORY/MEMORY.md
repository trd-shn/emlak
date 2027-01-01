# MEMORY — Uzun Vadeli Hafıza

## Proje Tablosu
- **Portföy Avcısı (emlak):** Sahibinden emlak lead takip paneli → ortak web panel,
  Supabase/Postgres veri. Ana kaynak = Drive "TumGeneral"; `portfoy-takip` panel
  kopyası ile birleştirilecek.
- **emlak repo:** /home/user/emlak, branch `arena/da5334a2-emlak`.
- **Supabase:** Proje = `portfoy-avisi` (ref: `thmmbahnxwzoddebqusy`, eu-central-1, free).
  **tardigradsoftware projesine DOKUNMAYIN** — ayrı önemli proje.
  Tablolar: profiles (admin/member), listings, leads, audit_log.
  Admin: `sahin.1453@gmail.com` (şifre hafızada saklanmaz).
- **Web panel:** `panel/` eski demo. **Ana sistem:** `saas-app/` (Next.js 15 +
  PostgreSQL + Drizzle, multi-tenant SaaS starter). `/ilanlar` + `/leads` eklendi,
  soft delete + audit aktif. **Çalışıyor:** http://localhost:3000 (yerel Postgres).
  GitHub'da ana repo branch'inde (tek GitHub). `.env` takip edilmez; üretimde
  DATABASE_URL değişmeli. **GitHub Pages:** gh token'da Pages yetki yok (403).
- **DB:** yerel embedded Postgres (pgserver, 127.0.0.1:5432). Supabase DB'ye sandbox
  ağından ulaşılmıyor (sadece beyaz listede host'lara çıkış var).

## Karar Özeti
- Deneme limiti 2; onaylı değişim flow'u (bkz. RULES.md).
- Hafıza sistemi = AI_MEMORY/ Markdown tabanı, INDEX üzerinden arama.

## Hata Defteri
- Supabase DB bağlantısı (port 5432/6543) → sandbox ağ kısıtlaması; çözüm: yerel
  embedded Postgres (pgserver) + listen_addresses=127.0.0.1.
- `pgserver` isimli script → circular import; çözüm: dosyayı pg_runner.py olarak değiştirmek.

## 2027-01-01 Test
Deneme limiti 2 doğrulandı.
