# Sürüm ve Dağıtım Süreci (Release SOP)

Bu doküman, **IPTV Player Pro** için yeni bir sürüm yayınlarken izlenmesi gereken standart kurumsal adımları tanımlar.

---

## 1. Versiyonlama Standardı (SemVer)

`MAJOR.MINOR.PATCH` formatı kullanılır (`package.json` → `version`):
- **PATCH (`1.0.x`):** Hata düzeltmeleri, küçük UI iyileştirmeleri, geriye dönük uyumlu güncellemeler.
- **MINOR (`1.x.0`):** Yeni özellikler (ör. yeni görünüm, yeni entegrasyon, geriye dönük uyumlu).
- **MAJOR (`x.0.0`):** Mimari kırılmalar veya veri şemasında geriye dönük uyumsuz değişiklikler.

---

## 2. Release Öncesi Kontrol Listesi

1. **Çalışma Alanı Temizliği:**
   - `git status` temiz olmalı, istenmeyen geçici dosyalar veya test artıkları bulunmamalıdır.
2. **Tip ve Build Doğrulaması:**
   ```bash
   npx tsc --noEmit
   npm run build
   ```
   Her iki komut da hatasız tamamlanmalıdır.
3. **Changelog Güncellemesi:**
   - `src/data/changelog.ts` dosyasına yeni sürüm numarası, tarih ve kullanıcı dostu değişiklik maddeleri eklenmelidir.
4. **Versiyon Artırımı:**
   - `package.json` içindeki `"version"` alanı güncellenmelidir.

---

## 3. Paketleme (Build & Artifacts)

Platforma göre ilgili komutu çalıştırın:

```bash
# macOS (.dmg ve .zip)
npm run dist:mac

# Windows (.exe NSIS Installer ve Portable)
npm run dist:win

# Her iki platform
npm run dist:all
```

Çıktılar `package.json` yapılandırması gereği `release/` dizinine üretilir (`electron-builder`).

---

## 4. Yayınlama (GitHub Releases & Auto-Updater)

`electron-updater`, `package.json` içindeki `build.publish` tanımını kullanır:
- **Owner:** `efekurttepee`
- **Repo:** `iptvPlayer`

Yayın adımları:
1. Release commit'ini atın: `release: vX.Y.Z - <kısa özet>`
2. Etiket oluşturun ve pushlayın:
   ```bash
   git tag vX.Y.Z
   git push origin main --tags
   ```
3. GitHub Releases üzerinde `vX.Y.Z` tag'i ile release açın ve `release/` altındaki güncel kurulum dosyalarını + `.blockmap` + `latest*.yml` metadata dosyalarını yükleyin (`electron-updater` çalışması için `latest.yml` / `latest-mac.yml` zorunludur).
4. Önceki bir sürüm üzerinden uygulama içi güncelleme bildirimini (`UpdateNotification` / `Header` CTA) test ederek doğrulayın.
