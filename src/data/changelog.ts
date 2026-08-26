export const APP_VERSION = '1.0.5';

export interface ChangelogItem {
  type: 'feature' | 'improvement' | 'fix';
  title: string;
  description: string;
  badge?: string;
}

export interface ChangelogRelease {
  version: string;
  title: string;
  releaseDate: string;
  isLatest?: boolean;
  highlightText?: string;
  changes: ChangelogItem[];
}

export const CHANGELOG_DATA: ChangelogRelease[] = [
  {
    version: '1.0.5',
    title: 'Akıllı Afiş & Dizi Geçmişi ve Performans Güncellemesi',
    releaseDate: '26 Ağustos 2026',
    isLatest: true,
    highlightText: 'Bu güncellemede film/dizi afişlerini otomatik bulan akıllı tarayıcı, optimize edilmiş dizi izleme geçmişi ve performans iyileştirmeleri eklendi.',
    changes: [
      {
        type: 'feature',
        title: 'Akıllı Poster Arama Motoru (SmartPoster)',
        description: 'IPTV sağlayıcınızda eksik, kırık veya kalitesiz olan film ve dizi afişleri iTunes, TVMaze ve Wikipedia üzerinden otomatik olarak yüksek çözünürlüklü bulunur.',
        badge: 'Yeni'
      },
      {
        type: 'feature',
        title: 'Yerel Afiş Önbellekleme (Local Poster Cache)',
        description: 'Bulunan tüm posterler yerel önbellekte saklanır. İnternet kotanız harcanmaz ve içerikler ışık hızında yüklenir.',
        badge: 'Hızlı'
      },
      {
        type: 'feature',
        title: 'Akıllı Dizi İzleme Geçmişi',
        description: 'İzleme geçmişinde bir dizinin tüm bölümleri listeyi doldurmak yerine en son izlediğiniz tek bir kartta toplanır ve tek tıkla kaldığınız yerden devam ettirir.',
        badge: 'Gelişmiş'
      },
      {
        type: 'feature',
        title: 'Sürüm Notları (Changelog) Sistemi',
        description: 'Her güncellemeden sonra gelen yenilikleri tek seferlik popup olarak görebilir, dilediğinizde Ayarlar menüsünden tekrar inceleyebilirsiniz.',
        badge: 'Yeni'
      },
      {
        type: 'improvement',
        title: 'Çoklu Hesap İzleme İzolasyonu & Temizlik',
        description: 'Farklı IPTV hesapları arasında geçiş yapıldığında izleme geçmişi artık birbirine karışmaz. Silinen hesapların artık kayıtları otomatik temizlenir.',
        badge: 'İyileştirme'
      },
      {
        type: 'improvement',
        title: 'macOS DMG Otomatik Kurulum ve Pencere Düzeni',
        description: 'macOS imzasız sürümlerde güncelleme indirildiğinde DMG otomatik açılarak kullanıcıya kolay kurulum sağlanır. Pencere kontrolleri hizalaması optimize edildi.',
        badge: 'macOS'
      },
      {
        type: 'improvement',
        title: 'Canlı Güncelleme Denetleyici Geri Bildirimleri',
        description: 'Ayarlar menüsünde güncelleme kontrolü yapılırken dönen yükleme animasyonu ve detaylı durum bildirimleri eklendi.',
        badge: 'UI/UX'
      },
      {
        type: 'fix',
        title: 'Kaldığı Yerden Devam Etme & TypeScript Hataları',
        description: 'Storage veri yönetimindeki tip uyumsuzlukları ve video oynatıcının zaman çizelgesi kayıt senkronizasyonundaki hatalar giderildi.',
        badge: 'Düzeltme'
      }
    ]
  },
  {
    version: '1.0.4',
    title: 'macOS Pencere İyileştirmeleri & Çekmece Menü',
    releaseDate: '25 Ağustos 2026',
    highlightText: 'Oynatıcı içi kanal çekmecesi ve macOS pencere butonları düzenlemeleri.',
    changes: [
      {
        type: 'improvement',
        title: 'Oynatıcı İçi Kanal Çekmecesi',
        description: 'Tam ekran video oynatılırken kanallar arasında kolayca geçiş yapmanızı sağlayan kategorili çekmece menü geliştirildi.',
        badge: 'İyileştirme'
      },
      {
        type: 'fix',
        title: 'macOS Trafik Işıkları ve Geri Butonu',
        description: 'Geri butonunun pencere sürükleme alanına takılması önlendi, üst boşluklar optimize edildi.',
        badge: 'macOS'
      }
    ]
  },
  {
    version: '1.0.3',
    title: 'Minimalist Koyu Tema & Arayüz Sadeleştirmesi',
    releaseDate: '24 Ağustos 2026',
    highlightText: 'Göz yormayan sade modern tasarım ve performans optimizasyonları.',
    changes: [
      {
        type: 'improvement',
        title: 'Sadeleştirilmiş Arayüz Tasarımı',
        description: 'Gereksiz neon efektler kaldırılarak profesyonel ve sade bir koyu tema standart hale getirildi.',
        badge: 'Tasarım'
      },
      {
        type: 'feature',
        title: 'Başlangıçta Otomatik Güncelleme Kontrolü',
        description: 'Uygulama açılışında sessizce yeni sürüm kontrolü yapılır ve güncel olduğunda kısa bir toast bildirimi gösterilir.',
        badge: 'Sistem'
      }
    ]
  },
  {
    version: '1.0.0',
    title: 'İlk Kararlı Sürüm',
    releaseDate: '20 Ağustos 2026',
    highlightText: 'Xtream Codes API destekli modern masaüstü IPTV oynatıcısı.',
    changes: [
      {
        type: 'feature',
        title: 'Canlı TV, Film (VOD) ve Dizi Desteği',
        description: 'Xtream API ve M3U formatındaki yayınları kategorilere göre hızlıca listeleyin ve izleyin.',
        badge: 'Çekirdek'
      },
      {
        type: 'feature',
        title: 'Kaldığı Yerden Devam Etme (Resume Playback)',
        description: 'İzlediğiniz filmlerde ve dizi bölümlerinde kaldığınız saniye otomatik olarak kaydedilir.',
        badge: 'Çekirdek'
      }
    ]
  }
];
