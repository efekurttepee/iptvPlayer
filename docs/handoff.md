# Engineering Handoff — IPTV Player Pro

> **Son Güncelleme:** 2027-01-01
> **Aktif Sürüm:** `1.0.7` (`package.json`)
> **Aktif Branch:** `main` (`HEAD`: `4eee183`)

Bu doküman, projeyi devralan mühendisin veya AI ajanının sıfır bağlam kaybıyla çalışmaya devam edebilmesi için projenin mevcut durumunu, mimari özetini, çalışma ortamını, bilinen teknik borçları ve sonraki adımları içerir.

---

## 1. Proje Özeti

**IPTV Player Pro** (`iptv-player-desktop`), Windows (`.exe` NSIS / Portable) ve macOS (`.dmg` / `.zip`) için Electron + React + TypeScript ile geliştirilmiş masaüstü IPTV oynatıcı uygulamasıdır.

### Temel Teknoloji Yığını
- **Frontend:** React `^18.3.1`, TypeScript `^5.7.3`, Vite `^6.1.0`, Tailwind CSS `^3.4.17`, `lucide-react`
- **Video Oynatma:** `hls.js` `^1.5.17`
- **Masaüstü Kabuğu:** Electron `^34.2.0`, `electron-builder` `^25.1.8`, `electron-updater` `^6.8.9`
- **Dağıtım Hedefi:** GitHub Releases (`efekurttepee/iptvPlayer`)

---

## 2. Mevcut Durum (Current State)

### Son Tamamlanan İşler (Son Commit'ler)
- `4eee183` — `docs(changelog): move changelog system entry to v1.0.5 and refine v1.0.6 entries`
- `ee66844` — `release: v1.0.6 - bump version and add changelog entry for vertical posters, header update button & db path fix`
- `bd6f6a9` — `feat(header): place update CTA button directly to the left of search icon`
- `8bd6de0` — `feat(dashboard): add prominent update notification banner and cta button when update is available`
- `a0325d4` — `style(history): convert watch history cards to vertical 2:3 poster grid`
- `3593529` — `fix(settings): fetch and display local database path on modal open`
- `bdca4eb` — `release: v1.0.5 - changelog system, smart poster scraper, series resume grouping & bug fixes`

### Çalışma Alanı (Working Tree) Durumu
- `M electron/main.js` — Satır 95'te önemsiz bir boşluk değişikliği (`setFullScreen  (!mainWindow.isFullScreen())`) mevcut. Commit edilmeden önce geri alınmalı (`git checkout -- electron/main.js`) veya temizlenmelidir.
- Kök dizinde önceki release artefakt klasörleri bulunmaktadır: `GITHUB_RELEASE_v1.0.4/`, `GITHUB_RELEASE_v1.0.5/`, `GITHUB_RELEASE_v1.0.6/` ve `release/`.

---

## 3. Hızlı Başlangıç ve Komutlar

```bash
# Bağımlılıkları kur
npm install

# Geliştirme modunda çalıştır (Vite + Electron)
npm run electron:dev

# Sadece web önizleme (Vite)
npm run dev

# Production frontend build
npm run build

# Platform paketleme
npm run dist:mac    # macOS (.dmg, .zip)
npm run dist:win    # Windows (.exe NSIS + Portable)
npm run dist:all    # macOS + Windows
```

---

## 4. Bilinen Teknik Borçlar ve Dikkat Edilecekler

1. **Çift Electron Dosyası (`*.cjs` vs `*.js`):**
   - `package.json` içinde `"main": "electron/main.cjs"` tanımlıdır ve aktif yapı `.cjs` dosyalarını (`main.cjs`, `preload.cjs`, `database.cjs`, `httpClient.cjs`, `updater.cjs`) kullanmaktadır.
   - Ancak `electron/main.js` ve `electron/preload.js` dosyaları da repoda durmaktadır. Kullanılmıyorlarsa kaldırılmalı veya rolleri netleştirilmelidir.
2. **Release Klasörleri:**
   - `GITHUB_RELEASE_v1.0.4`, `GITHUB_RELEASE_v1.0.5`, `GITHUB_RELEASE_v1.0.6` klasörleri çalışma dizininde yer almaktadır; `.gitignore` politikası ve GitHub Release arşivleme stratejisi gözden geçirilmelidir.
3. **Otomatik Test / Lint Altyapısı:**
   - `package.json` içinde henüz `lint`, `typecheck` (`tsc --noEmit`) veya `test` script'i bulunmamaktadır. Kurumsal kalite kapısı için `typecheck` + `lint` + birim test script'lerinin eklenmesi önerilir.

---

## 5. Öncelikli Sonraki Adımlar (Next Priorities)

- [ ] `electron/main.js` üzerindeki istemsiz boşluk değişikliğini temizlemek ve `electron/*.js` legacy dosyalarının durumunu netleştirmek.
- [ ] `package.json`'a `typecheck` (`tsc --noEmit`) script'i ekleyip CI / pre-release doğrulamasına dahil etmek.
- [ ] Yeni özellik / hata düzeltme taleplerini [contributing.md](./contributing.md) ve [release-process.md](./release-process.md) standartlarına göre yürütmek.

---

## 6. Handoff Kayıt Defteri (Session Log)

| Tarih | Sorumlu | Özet | Durum |
| :--- | :--- | :--- | :--- |
| 2027-01-01 | Mühendislik / AI | Kurumsal `docs/` yapısı (`README.md`, `handoff.md`, `architecture.md`, `release-process.md`, `contributing.md`) oluşturuldu. | Tamamlandı |
| 2027-01-01 | Mühendislik / AI | `VideoPlayer` "Bölümler" çekmecesi bölüm değiştirme hatası (non-HLS auto-play, M3U `direct_source`, tip uyumu), geçmişten açılışta `allEpisodes` yükleme ve tip-izoleli End Screen (5 sn geri sayım) eklendi (`tsc` + `vite build` geçti). | Tamamlandı |
| 2027-01-01 | Mühendislik / AI | `v1.0.7` sürümü hazırlandı (`package.json`, `changelog.ts`, `updater.cjs`, macOS `arm64` + Windows `x64` paketleri `GITHUB_RELEASE_v1.0.7/` içinde). | Hazır |
