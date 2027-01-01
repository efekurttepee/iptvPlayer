# Katkı ve Mühendislik Standartları

Bu doküman, projede kod kalitesini, okunabilirliği ve sürdürülebilirliği korumak için uyulması gereken mühendislik kurallarını tanımlar.

---

## 1. Commit Mesajı Standardı (Conventional Commits)

Projede **Conventional Commits** formatı uygulanır:

```text
<type>(<scope>): <kısa açıklama>
```

| Type | Kullanım Amacı | Örnek |
| :--- | :--- | :--- |
| `feat` | Yeni özellik | `feat(header): place update CTA button left of search icon` |
| `fix` | Hata düzeltmesi | `fix(settings): fetch and display local database path` |
| `style` | Görsel / CSS / UI düzenlemeleri | `style(history): convert watch history cards to vertical grid` |
| `refactor` | Davranış değiştirmeyen kod iyileştirmesi | `refactor(services): extract poster cache lookup helper` |
| `docs` | Dokümantasyon ve changelog | `docs(changelog): refine v1.0.6 entries` |
| `release` | Sürüm bump ve release hazırlığı | `release: v1.0.6 - bump version and add changelog entry` |
| `chore` | Bağımlılık, config, bakım işleri | `chore(build): update electron-builder config` |

---

## 2. Kod Kalitesi Kuralları

- **Tekrarı Önle (DRY):** Aynı mantık iki yerde tekrarlanıyorsa `src/utils/` veya ilgili servis altında tek bir yardımcı fonksiyona çıkarın.
- **Küçük ve Odaklı Fonksiyonlar:** Uzun fonksiyonları anlamlı parçalara bölün; derin iç içe `if/else` yerine erken dönüş (early return) kullanın.
- **Tip Güvenliği:** TypeScript'te `any` kullanımından kaçının; paylaşılan veri modellerini `src/types/index.ts` içinde tanımlayın.
- **IPC Güvenliği:** Renderer sürecine yeni native yetenek açarken yalnızca `electron/preload.cjs` üzerinden dar kapsamlı kanal tanımlayın; tam Node.js erişimi vermeyin.

---

## 3. Değişiklik Sonrası Doğrulama (Definition of Done)

Her görev tamamlandı sayılmadan önce aşağıdaki kontroller yapılmalıdır:

- [ ] `npx tsc --noEmit` hatasız geçiyor.
- [ ] `npm run build` hatasız tamamlanıyor.
- [ ] Değişiklik kullanıcıya yansıyan bir özellik/düzeltme ise `npm run electron:dev` ile masaüstü penceresinde doğrulandı.
- [ ] Mimari veya süreç değiştiyse `docs/` altındaki ilgili doküman (ve gerekiyorsa `docs/handoff.md`) güncellendi.
