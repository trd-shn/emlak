# RULES — Kalıcı Talimatlar ve Çalışma Kuralları

## Deneme Kuralları (Öncelik)
1. Bir sorun yaşandığında en fazla **2 deneme**.
2. 2. deneme başarısız → dur, sorunu kısa ve net anlat.
3. Kullanıcı "tekrar dene" veya "farklı yöntem" derse harekete geç.
4. Yöntemler önce sunulur; onay alınmadan autonom büyük değişiklik yapma.

## Değişiklik Flow'u
1. Talep anlaşılır → gerekiyorsa durum incelenir.
2. Plan 1-3 madde ile yazılır.
3. Onay → uygulanır.
4. Sorun çıkarsa yukarıdaki kural geçerli.

## Proje Kuralları
- Tek canonical kaynak: ana proje dosyaları. `portfoy-takip` kopyası ile birleştirilecek.
- Veri dosyası (`data/state.json`) korumalı; kırmızı kod (crash, veri kaybı) olursa durdur ve bildir.
- Dokümantasyon tutarlı; her karar `DECISIONS.md`'ye not edilir.

## Otomasyon Kuralları (2027-01-01 eklenen)
- Kullanıcıya hiçbir işlemi yaptırılmaz; **her şey otomatik** yapılır.
- Commit/push, dosya taşıma, kurulum gibi rutin işler de otomatik.
- Yalnızca kullanıcı onayı gerektiren: büyük değişiklikler, silme/arşivleme
  veya kırmızı kod durumları.

## Hafıza Kuralları
- **Hafıza + tüm önemli içerik GitHub'da tutulur.** Oturum kapanırsa veya
  proje başka bir ZEKA'ya devredoldursa bilgi kaybolmaz.
- Aynı bilgiyi birden fazla dosyaya kopyalama.
- Gereksiz konunun hafızaya yazılmaması; yalnızca kalıcı/önemli bilgi.
- Sezgisel kesinleştirme yapma; çelişki varsa kullanıcıya ilet.
- Gizli bilgi (şifre, token) kaydedilemez.
