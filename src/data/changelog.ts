export const APP_VERSION = '1.0.7';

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
    version: '1.0.7',
    title: 'Sorunsuz Bölüm Geçişi & Akıllı Bitiş Ekranı',
    releaseDate: '1 Ocak 2027',
    isLatest: true,
    highlightText: 'Bu güncellemede oynatıcı içi "Bölümler" menüsünden bölüm değiştirme sorunu tamamen giderildi, M3U/Xtream uyumluluğu güçlendirildi ve film/dizi bitiş ekranı eklendi.',
    changes: [
      {
        type: 'fix',
        title: 'Oynatıcı İçi Bölüm Değiştirme & M3U Desteği',
        description: 'Bölümler çekmecesinden başka bir bölüm seçildiğinde videonun başlamaması sorunu çözüldü. Hem M3U hem Xtream Codes kaynaklarında seçilen bölüm anında otomatik oynatılır.',
        badge: 'Düzeltme'
      },
      {
        type: 'feature',
        title: '5 Saniyelik Geri Sayımlı Dizi & Film Bitiş Ekranı',
        description: 'Dizi bölümü bittiğinde 5 saniyelik geri sayım ile sonraki bölüme otomatik geçiş, iptal, bölümler ve tekrar izle seçenekleri eklendi. Filmlerde yalnızca tekrar izle ve kapat ekranı çıkar.',
        badge: 'Yeni'
      },
      {
        type: 'improvement',
        title: 'İzleme Geçmişinden Bölüm Listesi Desteği',
        description: 'Ana sayfadaki "Devam Et" veya "Tekrar İzle" ekranından açılan dizilerde de bölüm listesi arka planda otomatik yüklenir.',
        badge: 'İyileştirme'
      },
      {
        type: 'fix',
        title: 'Film & Canlı TV Tip İzolasyonu',
        description: 'Filmlerde ve Canlı TV kanallarında kesinlikle bölüm listesi veya dizi bitiş ekranı görünmemesi garanti altına alındı.',
        badge: 'Kararlılık'
      }
    ]
  },
  {
    version: '1.0.6',
    title: 'Dikey Sinematik Afişler & Hızlı Güncelleme Butonları',
    releaseDate: '26 Ağustos 2026',
    highlightText: 'Bu güncellemede izleme geçmişine dikey 2:3 sinematik afiş standardı, her sayfadan erişilebilen üst menü hızlı güncelleme butonu ve yerel veritabanı iyileştirmeleri eklendi.',
    changes: [
      {
        type: 'feature',
        title: 'Dikey Sinematik İzleme Geçmişi (2:3 Poster Standardı)',
        description: 'İzleme geçmişi ve tekrar izle ekranındaki kartlar Netflix tarzı dikey 2:3 poster standardına kavuştu. Afişler artık kırpılmadan tam boy görünür, aynı ekranda daha fazla içerik listelenir.',
        badge: 'Tasarım'
      },
      {
        type: 'feature',
        title: 'Üst Menü Arama Yanı Hızlı Güncelleme Butonu',
        description: 'Yeni bir sürüm yayınlandığında her sayfadan görülebilen üst arama butonunun solunda animasyonlu parlayan "Güncelle" butonu belirir.',
        badge: 'Kolaylık'
      },
      {
        type: 'improvement',
        title: 'Ana Sayfa Akıllı Güncelleme Çubuğu',
        description: 'Güncelleme bildirimi kapatılsa dahi ana sayfa üzerinde dikkat çekici ve doğrudan güncellemeye yönlendiren bilgi çubuğu eklendi.',
        badge: 'UI/UX'
      },
      {
        type: 'fix',
        title: 'Yerel DB Konumu & Video Oynatıcı Senkronizasyonu',
        description: 'Ayarlar menüsünde yerel veritabanı dosya konumunun anında yüklenmesi sağlandı ve video oynatıcının zaman çizelgesi kayıt senkronizasyonu düzeltildi.',
        badge: 'Düzeltme'
      }
    ]
  },
  {
    version: '1.0.5',
    title: 'Akıllı Afiş Tarayıcı, Dizi İzleme Geçmişi & Sürüm Notları',
    releaseDate: '26 Ağustos 2026',
    highlightText: 'Film ve dizi afişlerini otomatik bulan akıllı tarayıcı, dizi izleme geçmişi gruplaması ve sürüm notları (changelog) sistemi.',
    changes: [
      {
        type: 'feature',
        title: 'Akıllı Poster Arama Motoru (SmartPoster)',
        description: 'IPTV sağlayıcınızda eksik, kırık veya kalitesiz olan film ve dizi afişleri iTunes, TVMaze ve Wikipedia servisleri üzerinden otomatik olarak yüksek çözünürlüklü bulunur.',
        badge: 'Yeni'
      },
      {
        type: 'feature',
        title: 'Yerel Afiş Önbellekleme (Local Poster Cache)',
        description: 'Bulunan tüm posterler yerel önbellekte saklanır. İnternet kotanız harcanmaz ve içerikler sonraki açılışlarda anında yüklenir.',
        badge: 'Hızlı'
      },
      {
        type: 'feature',
        title: 'Akıllı Dizi Gruplama ve Kaldığı Yerden İzle',
        description: 'Aynı dizinin izlenen tüm bölümleri geçmişi doldurmak yerine en son izlediğiniz tek bir kartta toplanır ve tek tıkla kaldığınız yerden devam ettirir.',
        badge: 'Gelişmiş'
      },
      {
        type: 'feature',
        title: 'Sürüm Notları (Changelog) Sistemi',
        description: 'Her güncellemeden sonra gelen yenilikler tek seferlik modern bir popup ile gösterilir. Dilediğinizde Ayarlar menüsünden veya Dashboard rozetinden tüm sürüm geçmişi incelenebilir.',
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
        title: 'macOS DMG Otomatik Kurulum & Pencere Düzeni',
        description: 'macOS imzasız sürümlerde güncelleme indirildiğinde DMG otomatik açılarak kolay kurulum sağlanır. Üst pencere boşlukları optimize edildi.',
        badge: 'macOS'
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
