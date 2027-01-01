# IPTV Player Pro — Mühendislik Dokümantasyonu (`docs/`)

Bu klasör, **IPTV Player Pro** (`iptv-player-desktop`) projesinin kurumsal mühendislik standartlarına uygun teknik dokümantasyonunu, mimari kararlarını, sürüm süreçlerini ve ekip içi devir (handoff) kayıtlarını barındırır.

---

## Doküman İndeksi

| Doküman | Amaç | Hedef Kitle |
| :--- | :--- | :--- |
| [handoff.md](./handoff.md) | Aktif geliştirme durumu, son değişiklikler, açık işler, teknik borçlar ve oturum devir notları | Projeyi devralan geliştiriciler / AI ajanlar |
| [architecture.md](./architecture.md) | Electron Main/Preload/Renderer mimarisi, servis katmanı, yerel veritabanı ve SmartPoster akışı | Tüm mühendislik ekibi |
| [release-process.md](./release-process.md) | SemVer sürümleme, `changelog.ts` güncelleme, macOS/Windows paketleme ve GitHub Release SOP'u | Release manager / Geliştiriciler |
| [contributing.md](./contributing.md) | Git akışı, Conventional Commits standardı, kod kalitesi ve PR/doğrulama kontrol listesi | Tüm katkıda bulunanlar |

---

## Temel İlkeler

1. **Tek Doğruluk Kaynağı (Single Source of Truth):** Mimari veya sürüm akışı değiştiğinde ilgili `docs/*.md` dosyası aynı PR/commit içinde güncellenir.
2. **Yaşayan Handoff:** Her önemli çalışma oturumu veya milestone sonunda [handoff.md](./handoff.md) güncellenir; bir sonraki oturum doğrudan bu dosyayı okuyarak bağlam kaybı olmadan devam eder.
3. **Doğrulanmış Sürümleme:** Her sürüm (`dist:mac` / `dist:win`) öncesinde `package.json`, `src/data/changelog.ts` ve build çıktıları tutarlı şekilde doğrulanır.
