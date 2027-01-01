# Sistem Mimarisi — IPTV Player Pro

Bu doküman, uygulamanın ana süreç (Electron Main), ön yükleme köprüsü (Preload) ve arayüz (React Renderer) katmanları arasındaki sorumluluk dağılımını tanımlar.

---

## 1. Katmanlı Mimari Özeti

```text
iptvPlayer/
├── electron/                  # Electron Main & Native Katmanı
│   ├── main.cjs               # Ana süreç giriş noktası (package.json -> main)
│   ├── preload.cjs            # ContextBridge ile güvenli IPC köprüsü
│   ├── database.cjs           # Yerel JSON veritabanı yönetimi (iptv_player_data.json)
│   ├── httpClient.cjs         # CORS/ağ kısıtlarını aşan native HTTP istemcisi
│   ├── updater.cjs            # electron-updater & GitHub Releases yönetimi
│   └── installer.nsh          # Windows NSIS kurulum betiği
└── src/                       # React + TypeScript Renderer Katmanı
    ├── App.tsx                # Ana uygulama durumu, navigasyon ve modal orkestrasyonu
    ├── components/            # UI bileşenleri (Views, Modals, Player, Header)
    ├── services/              # İş mantığı ve veri erişim servisleri
    ├── utils/                 # Yardımcı araçlar (çeviri, başlık temizleme)
    ├── data/                  # Statik uygulama verileri (changelog.ts)
    └── types/                 # Paylaşılan TypeScript tip tanımları (index.ts)
```

---

## 2. Electron Main & Preload Katmanı (`electron/`)

- **`main.cjs`**: Uygulama yaşam döngüsünü (`BrowserWindow`), tam ekran/pencere kontrollerini ve IPC handler kayıtlarını yönetir.
- **`preload.cjs`**: Renderer sürecine doğrudan Node.js erişimi vermeden (`contextIsolation`), yalnızca izin verilen IPC kanallarını güvenli şekilde açar.
- **`database.cjs`**: Kullanıcı verilerini işletim sisteminin `userData` dizinindeki `iptv_player_data.json` dosyasında kalıcı olarak saklar:
  - **Windows:** `%APPDATA%\IPTV Player Pro\iptv_player_data.json`
  - **macOS:** `~/Library/Application Support/IPTV Player Pro/iptv_player_data.json`
- **`httpClient.cjs`**: IPTV sunucularına ve harici poster kaynaklarına yapılan istekleri Electron ana süreci üzerinden geçirerek tarayıcı CORS kısıtlamalarını önler.
- **`updater.cjs`**: `electron-updater` üzerinden GitHub Releases (`efekurttepee/iptvPlayer`) ile sürüm kontrolü, arka plan indirme ve kurulum tetiklemesini yönetir.

---

## 3. Frontend Katmanı (`src/`)

### Bileşenler (`src/components/`)
- **Ana Görünümler:** `Dashboard.tsx`, `LiveTvView.tsx`, `MoviesView.tsx`, `SeriesView.tsx`, `WatchHistoryView.tsx`
- **Oynatıcı & Medya:** `VideoPlayer.tsx` (`hls.js` tabanlı oynatıcı, klavye kısayolları, ses hafızası, resume playback), `SmartPoster.tsx`
- **Navigasyon & Bildirimler:** `Header.tsx`, `UpdateNotification.tsx`
- **Modallar:** `AccountModal.tsx`, `PlaylistsModal.tsx`, `SearchModal.tsx`, `SettingsModal.tsx`, `ChangelogModal.tsx`

### Servisler (`src/services/`)
- `xtreamApi.ts`: Xtream Codes API kimlik doğrulama ve kategori/kanal/VOD/dizi veri çekme katmanı.
- `m3uParser.ts`: M3U / M3U8 çalma listesi ayrıştırıcısı.
- `storage.ts`: Renderer tarafı veri okuma/yazma soyutlaması (IPC üzerinden `database.cjs` ile haberleşir).
- `posterScraperService.ts` & `localPosterCache.ts`: API anahtarı gerektirmeyen yerel öncelikli (local-first) SmartPoster çekme ve önbellekleme pipeline'ı.

### Yardımcılar (`src/utils/` & `src/data/`)
- `categoryTranslator.ts`: Yabancı kategori adlarını Türkçeleştirir.
- `titleCleaner.ts`: İçerik başlıklarını arama ve poster eşleştirme için normalize eder.
- `changelog.ts`: Uygulama içi "Yenilikler" (`ChangelogModal`) verisini tutar.
