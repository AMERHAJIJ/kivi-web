# KIVI - Kurumsal Web Sitesi

Modern, profesyonel ve tamamen frontend tabanlı bir kurumsal web sitesi. Çin-Türkiye ticaret köprüsü KIVI firması için hazırlanmıştır.

## 🌟 Özellikler

### Ana Sayfalar
- **Ana Sayfa (Home)**: Hero section, şirket tanıtımı, hizmet kartları, "Neden KIVI?" bölümü
- **Hakkımızda (About)**: Şirket genel bakışı, vizyon, misyon, faaliyet alanları
- **Hizmetlerimiz (Services)**: 4 ana hizmet kategorisi detaylı görseller ile
- **İletişim (Contact)**: İletişim bilgileri, WhatsApp entegrasyonu, iletişim formu, Google Maps

### Yönetim Paneli
- **Admin Panel**: İçerik yönetimi için hafif, frontend-only admin arayüzü
- HTML düzenlemeden içerik güncelleme
- Görsel URL'lerini değiştirme
- Bölümleri aktif/pasif etme
- Canlı önizleme
- JSON export/import

## 📋 Teknik Özellikler

- **Frontend Framework**: React + TypeScript
- **Styling**: Tailwind CSS v4
- **Veri Yönetimi**: Context API + localStorage
- **Routing**: Hash-based navigation (#home, #about, vb.)
- **Responsive**: Mobil, tablet ve masaüstü uyumlu
- **Dil**: Türkçe (İngilizce desteği için hazır yapı)

## 🎨 Tasarım

- **Renk Paleti**: Kurumsal gri tonları (koyu gri, açık gri, beyaz vurgular)
- **Tipografi**: Temiz ve profesyonel
- **Layout**: Minimalist ve modern
- **Görsel Tema**: Lojistik ve ticaret odaklı

## 📁 Proje Yapısı

```
/
├── App.tsx                      # Ana uygulama ve routing
├── components/
│   ├── ContentContext.tsx       # İçerik yönetimi context
│   ├── Header.tsx               # Site başlığı ve navigasyon
│   ├── Footer.tsx               # Site alt bilgisi
│   ├── Home.tsx                 # Ana sayfa
│   ├── About.tsx                # Hakkımızda sayfası
│   ├── Services.tsx             # Hizmetler sayfası
│   ├── Contact.tsx              # İletişim sayfası
│   └── Admin.tsx                # Admin paneli
├── styles/
│   └── globals.css              # Global stil tanımlamaları
└── README.md                    # Bu dosya
```

## 🚀 Kullanım

### Siteyi Görüntüleme

Site otomatik olarak Ana Sayfa ile açılır. Navigasyon menüsünden diğer sayfalara geçiş yapabilirsiniz:

- Ana Sayfa: `#home`
- Hakkımızda: `#about`
- Hizmetlerimiz: `#services`
- İletişim: `#contact`

### Admin Paneline Erişim

Admin paneline erişmek için:
1. Footer'daki "Site Yönetimi" linkine tıklayın
2. Veya URL'e `#admin` ekleyin

### İçerik Düzenleme

Admin panelinde 6 ana sekme bulunur:

#### 1. Site Genel
- Site adı ve sloganı
- Footer açıklaması
- Telif hakkı metni

#### 2. Ana Sayfa
- **Hero Bölümü**: Başlık, alt başlık, CTA butonu
- **Tanıtım**: Şirket hakkında kısa bilgi
- **Neden KIVI**: 4 özellik kartı (başlık, açıklama, ikon)

#### 3. Hakkımızda
- Genel tanıtım metni
- Vizyon (başlık ve içerik)
- Misyon (başlık ve içerik)
- Faaliyet alanları

#### 4. Hizmetler
- Sayfa başlığı ve alt başlığı
- 4 hizmet kategorisi:
  - E-Ticaret & Medya Hizmetleri
  - İthalat & Tedarik
  - Lojistik & Kapıdan Kapıya Teslimat
  - Danışmanlık & Gümrük İşlemleri
- Her hizmet için: başlık, açıklama, görsel URL

#### 5. İletişim
- İletişim bilgileri (telefon, e-posta, WhatsApp, adres)
- Google Maps embed URL
- İletişim formu etiketleri

#### 6. Bölüm Ayarları
- "Neden KIVI?" bölümünü göster/gizle
- İletişim formunu göster/gizle
- Haritayı göster/gizle

### Değişiklikleri Kaydetme

1. İstediğiniz değişiklikleri yapın
2. Sağ üstteki **"Kaydet"** butonuna tıklayın
3. Değişiklikler localStorage'a kaydedilir
4. **"Önizleme"** butonu ile değişiklikleri canlı görüntüleyin

### Yedekleme

Değişikliklerinizi yedeklemek için:
1. Admin panelinde **"JSON İndir"** butonuna tıklayın
2. `kivi-content.json` dosyası indirilir
3. Bu dosyayı güvenli bir yerde saklayın

### Sıfırlama

Tüm değişiklikleri varsayılan değerlere döndürmek için:
1. Admin panelinde **"Sıfırla"** butonuna tıklayın
2. Onay mesajını kabul edin
3. Sayfa otomatik yenilenir

## 🎯 Hizmet Kategorileri

### 1. E-Ticaret & Medya Hizmetleri
- Platform entegrasyonu (Taobao, Tmall, Alibaba)
- Ürün fotoğrafçılığı
- Sosyal medya pazarlama
- Platform yönetimi

### 2. İthalat & Tedarik
- Tedarikçi araştırması
- Kalite kontrol
- Numune tedariki
- Toplu sipariş koordinasyonu

### 3. Lojistik & Kapıdan Kapıya Teslimat
- Hava, deniz, kara taşımacılığı
- Depolama hizmetleri
- Kapıdan kapıya teslimat
- Kargo takibi

### 4. Danışmanlık & Gümrük İşlemleri
- Gümrük mevzuatı danışmanlığı
- Belgelendirme desteği
- Vergi optimizasyonu
- Ticari sözleşme hazırlama

## 📱 Responsive Tasarım

Site 3 breakpoint'te optimize edilmiştir:

- **Mobil**: < 768px
- **Tablet**: 768px - 1024px
- **Masaüstü**: > 1024px

## ⚙️ Veri Yönetimi

### localStorage Kullanımı

Tüm içerik değişiklikleri tarayıcının localStorage'ında saklanır:

- **Anahtar**: `kivi-content`
- **Format**: JSON
- **Boyut**: ~10-15 KB

### Önemli Notlar

- localStorage tarayıcıya özgüdür
- Tarayıcı verilerini temizlerseniz değişiklikler kaybolur
- Önemli değişiklikleri JSON olarak yedekleyin
- Kimlik doğrulama yoktur (frontend-only)

## 🔧 Özelleştirme

### Görselleri Değiştirme

1. Admin paneline gidin
2. İlgili bölümü seçin (Hizmetler, vb.)
3. "Görsel URL" alanına yeni URL girin
4. Kaydedin

### Renk Teması Değiştirme

Renk temasını değiştirmek için `/styles/globals.css` dosyasını düzenleyin:

```css
:root {
  --primary: #030213;     /* Ana renk */
  --background: #ffffff;   /* Arkaplan */
  --foreground: oklch(0.145 0 0); /* Metin rengi */
  /* ... diğer renkler */
}
```

### İngilizce Desteği Ekleme

Çoklu dil desteği eklemek için:

1. `ContentContext.tsx`'te dil seçimi state'i ekleyin
2. Her dil için ayrı içerik nesnesi oluşturun
3. Header'a dil değiştirici buton ekleyin

## 🚫 Dahil Olmayan Özellikler

Bu statik web sitesinde bulunmayan özellikler:

- Backend sistemi
- Veritabanı
- Kullanıcı hesapları
- E-ticaret/ödeme sistemi
- Ürün kataloğu
- Fiyatlandırma
- Dashboard/panel yetkilendirmesi
- Dosya yükleme

## 📞 İletişim Özellikleri

### WhatsApp Entegrasyonu

İletişim sayfasındaki WhatsApp butonu otomatik olarak:
- Admin panelinde tanımlı WhatsApp numarasını kullanır
- Tıklandığında WhatsApp Web/App açar
- Doğrudan mesajlaşma başlatır

### İletişim Formu

İletişim formu frontend-only'dir:
- Form gönderildiğinde console'a log yapar
- Başarı mesajı gösterir
- Backend entegrasyonu yoktur
- Gerçek kullanımda EmailJS, Formspree veya benzeri servisler entegre edilebilir

### Google Maps

Harita gösterimi için:
1. Google Maps'te konumunuzu bulun
2. "Paylaş" > "Haritayı göm" seçin
3. Embed kodundaki `src` URL'ini kopyalayın
4. Admin panelinde "Google Maps Embed URL" alanına yapıştırın

## 🎨 Tasarım Sistemi

### Renkler

- **Ana Renk**: Gray-900 (#111827)
- **Arka Plan**: Gray-50 (#F9FAFB)
- **Beyaz**: #FFFFFF
- **Vurgu**: Green-600 (WhatsApp butonu)

### Bileşenler

- **Butonlar**: Rounded-lg (0.5rem), padding 0.75rem 2rem
- **Kartlar**: Shadow-sm hover:shadow-md, rounded-xl
- **Form Elemanları**: Border-gray-300, focus:ring-gray-900

### Spacing

- **Bölüm Arası**: py-16 (4rem)
- **Container Padding**: px-4 (1rem)
- **Kart İçi**: p-6 veya p-8

## 🔐 Güvenlik Notları

Bu frontend-only bir projedir:

- Admin paneline kimlik doğrulama yoktur
- localStorage herkese açıktır
- Hassas veri saklamayın
- Üretim ortamında backend güvenliği ekleyin

## 📦 Barındırma

Site statik hosting servislerinde barındırılabilir:

### Önerilen Platformlar

- **Netlify**: Ücretsiz, otomatik deployment
- **Vercel**: React için optimize
- **Hostinger**: Paylaşımlı hosting
- **GitHub Pages**: Ücretsiz statik hosting

### Deployment Adımları

1. Projeyi build edin
2. Build dosyalarını hosting'e yükleyin
3. Domain ayarlarını yapın
4. SSL sertifikası aktif edin

## 🐛 Sorun Giderme

### Değişiklikler Kayboldu

- localStorage temizlendi mi kontrol edin
- Farklı tarayıcı/cihaz kullanıyor musunuz?
- JSON yedeğinizi geri yükleyin

### Görseller Yüklenmiyor

- Görsel URL'lerinin doğru olduğundan emin olun
- HTTPS URL'leri kullanın
- CORS hatası olmadığını kontrol edin

### Sayfa Yeniden Yükleniyor

- Hash navigation kullanıldığı için normal
- SPA davranışı için router kütüphanesi eklenebilir

## 📝 Lisans

Bu proje özel kullanım için hazırlanmıştır.

## 🙏 Teşekkürler

Bu kurumsal web sitesi KIVI firması için özel olarak tasarlanmıştır.

---

**Not**: Bu frontend-only bir projedir. Gerçek bir üretim ortamında backend, veritabanı ve güvenlik özellikleri eklenmelidir.
