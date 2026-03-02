# KIVI Web Sitesi - Deployment (Yayına Alma) Rehberi

Bu dokümanda KIVI web sitesini çeşitli hosting platformlarına nasıl yayınlayacağınızı bulacaksınız.

## 📋 Ön Hazırlık

### Gereksinimler

- ✅ Tamamlanmış web sitesi kodu
- ✅ Domain adı (opsiyonel)
- ✅ Hosting hesabı
- ✅ FTP/SFTP bilgileri (klasik hosting için)

### Deployment Öncesi Kontrol Listesi

- [ ] Tüm içerikler gözden geçirildi
- [ ] İletişim bilgileri doğru
- [ ] Görseller yükleniyor
- [ ] Tüm sayfalar test edildi
- [ ] Mobil görünüm kontrol edildi
- [ ] WhatsApp numarası doğru
- [ ] Google Maps konumu doğru

---

## 🚀 Deployment Seçenekleri

### Seçenek 1: Netlify (ÖNERİLEN)

**Avantajlar:**
- ✅ Ücretsiz
- ✅ Otomatik HTTPS
- ✅ Hızlı CDN
- ✅ Kolay deployment
- ✅ Otomatik güncelleme

**Adımlar:**

1. **Netlify'a Kayıt**
   - netlify.com adresine gidin
   - Ücretsiz hesap oluşturun

2. **Site Oluşturma**
   - "Add new site" > "Deploy manually" seçin
   - Build klasörünü sürükle-bırak yapın
   - Veya GitHub'dan otomatik deploy kurun

3. **Domain Bağlama (Opsiyonel)**
   - Site settings > Domain management
   - Custom domain ekleyin
   - DNS ayarlarını yapın

4. **Özel Ayarlar**
   - `netlify.toml` dosyası (gerekirse):
   ```toml
   [build]
     publish = "dist"
     command = "npm run build"

   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```

**Maliyet:** Ücretsiz (limitsiz site)

---

### Seçenek 2: Vercel

**Avantajlar:**
- ✅ Ücretsiz
- ✅ React için optimize
- ✅ Hızlı build
- ✅ Otomatik HTTPS
- ✅ Kolay kullanım

**Adımlar:**

1. **Vercel'e Kayıt**
   - vercel.com adresine gidin
   - GitHub ile giriş yapın

2. **Proje Import**
   - "Add New Project"
   - GitHub repository seçin veya dosya yükleyin
   - Framework preset: React/Vite seçin

3. **Deploy**
   - "Deploy" butonuna tıklayın
   - Otomatik build ve deploy yapılır

4. **Domain Ayarları**
   - Settings > Domains
   - Custom domain ekleyin

**Maliyet:** Ücretsiz (kişisel projeler için)

---

### Seçenek 3: Hostinger (Klasik Hosting)

**Avantajlar:**
- ✅ Tanıdık cPanel arayüzü
- ✅ Türkçe destek
- ✅ Email hosting dahil
- ✅ Uygun fiyat

**Adımlar:**

1. **Hosting Satın Alma**
   - hostinger.com.tr
   - Shared hosting paketi seçin
   - Domain ile birlikte alabilirsiniz

2. **Build Dosyalarını Hazırlama**
   - Projeyi build edin: `npm run build`
   - `dist` veya `build` klasörü oluşur
   - Bu klasörü bilgisayarınıza indirin

3. **cPanel'e Giriş**
   - Hosting kontrol paneline giriş yapın
   - File Manager'ı açın
   - `public_html` klasörüne gidin

4. **Dosya Yükleme**
   - Upload butonuna tıklayın
   - Build klasöründeki TÜM dosyaları seçin
   - Yükleyin
   - Veya FTP ile yükleyin:
     ```
     Host: ftp.yourdomain.com
     Username: [cPanel kullanıcı adı]
     Password: [cPanel şifre]
     Port: 21
     ```

5. **HTTPS Kurulumu**
   - cPanel > SSL/TLS Status
   - AutoSSL ile ücretsiz sertifika
   - Veya Let's Encrypt kullanın

6. **Test**
   - yourdomain.com adresine gidin
   - Tüm sayfaları test edin

**Maliyet:** ~₺50-100/ay (paylaşımlı hosting)

---

### Seçenek 4: GitHub Pages

**Avantajlar:**
- ✅ Ücretsiz
- ✅ GitHub entegrasyonu
- ✅ Version control

**Adımlar:**

1. **GitHub Repository Oluşturma**
   - github.com'da yeni repo
   - Kodu push edin

2. **GitHub Actions Workflow**
   - `.github/workflows/deploy.yml` oluşturun:
   ```yaml
   name: Deploy

   on:
     push:
       branches: [ main ]

   jobs:
     build-and-deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v2
         - uses: actions/setup-node@v2
         - run: npm install
         - run: npm run build
         - uses: peaceiris/actions-gh-pages@v3
           with:
             github_token: ${{ secrets.GITHUB_TOKEN }}
             publish_dir: ./dist
   ```

3. **GitHub Pages Aktifleştirme**
   - Settings > Pages
   - Source: gh-pages branch
   - Save

4. **Erişim**
   - `https://username.github.io/repository-name`

**Maliyet:** Ücretsiz

---

### Seçenek 5: Cloudflare Pages

**Avantajlar:**
- ✅ Ücretsiz
- ✅ Hızlı CDN
- ✅ Güvenlik özellikleri
- ✅ Sınırsız bant genişliği

**Adımlar:**

1. **Cloudflare'e Kayıt**
   - pages.cloudflare.com
   - Hesap oluşturun

2. **Proje Oluşturma**
   - "Create a project"
   - GitHub bağlantısı
   - Repository seçin

3. **Build Ayarları**
   - Build command: `npm run build`
   - Build output: `dist`
   - Deploy

4. **Custom Domain**
   - Settings > Custom domains
   - Domain ekleyin

**Maliyet:** Ücretsiz (sınırsız)

---

## 🔧 FTP ile Manuel Deployment

### Gerekli Bilgiler

FTP bilgilerinizi hosting sağlayıcınızdan alın:
- FTP Host/Server
- Username
- Password
- Port (genelde 21)

### FileZilla Kullanımı

1. **FileZilla İndir**
   - filezilla-project.org
   - Ücretsiz FTP client

2. **Bağlantı Kurma**
   - Host: ftp.yourdomain.com
   - Username: [kullanıcı adı]
   - Password: [şifre]
   - Port: 21
   - "Quickconnect"

3. **Dosya Yükleme**
   - Sol panel: Bilgisayarınızdaki build klasörü
   - Sağ panel: `public_html` veya `www` klasörü
   - Dosyaları sürükle-bırak

4. **İzinleri Ayarlama**
   - Klasörler: 755
   - Dosyalar: 644

---

## 🌐 Domain Ayarları

### Domain Satın Alma

**Önerilen Platformlar:**
- GoDaddy
- Namecheap
- Google Domains
- Hostinger (hosting ile birlikte)

**Fiyat:** ~₺50-200/yıl (.com için)

### DNS Ayarları

**Netlify/Vercel için:**
```
A Record: 
Name: @
Value: [Platform'un IP adresi]

CNAME Record:
Name: www
Value: [yourdomain.netlify.app]
```

**Klasik Hosting için:**
```
A Record:
Name: @
Value: [Hosting IP adresi]

CNAME Record:
Name: www
Value: yourdomain.com
```

**Propagasyon:** 24-48 saat sürebilir

---

## ✅ Deployment Sonrası Kontroller

### Temel Kontroller

- [ ] Ana sayfa açılıyor
- [ ] Tüm sayfalar erişilebilir
- [ ] Navigasyon çalışıyor
- [ ] Görseller yükleniyor
- [ ] Mobil görünüm düzgün
- [ ] HTTPS aktif (🔒 ikonu)
- [ ] Admin paneli açılıyor
- [ ] İletişim formu görünüyor

### İşlevsellik Testleri

- [ ] Telefon numarasına tıklayınca arama başlıyor
- [ ] Email adresine tıklayınca mail açılıyor
- [ ] WhatsApp butonu çalışıyor
- [ ] Harita yükleniyor
- [ ] Admin panelinde kaydetme çalışıyor
- [ ] Önizleme çalışıyor

### SEO ve Performans

- [ ] Sayfa yükleme hızı < 3 saniye
- [ ] Lighthouse score > 80
- [ ] Meta tags doğru
- [ ] Favicon görünüyor
- [ ] Google'da indexleniyor (birkaç gün sonra)

---

## 🔍 Google Search Console Kurulumu

### Adımlar

1. **Search Console'a Giriş**
   - search.google.com/search-console
   - Google hesabı ile giriş

2. **Site Ekleme**
   - "Add Property"
   - Domain URL'nizi girin

3. **Doğrulama**
   - HTML dosyası yükleme
   - veya DNS TXT record
   - veya Google Analytics

4. **Sitemap Gönderme**
   - Sitemaps > "Add sitemap"
   - `/sitemap.xml` (oluşturmanız gerekir)

---

## 📊 Google Analytics Kurulumu

### Adımlar

1. **Analytics Hesabı**
   - analytics.google.com
   - Hesap oluşturun

2. **Tracking ID**
   - Yeni property oluşturun
   - Tracking ID'yi alın (G-XXXXXXXXXX)

3. **Koda Ekleme**
   - `index.html` dosyasına ekleyin:
   ```html
   <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'G-XXXXXXXXXX');
   </script>
   ```

4. **Test**
   - Real-time raporunda kendinizi görün

---

## 🔐 Güvenlik Önerileri

### Deployment Sonrası Güvenlik

1. **HTTPS Zorunlu**
   - Her zaman HTTPS kullanın
   - HTTP'den yönlendirme yapın

2. **Admin Paneli Koruması**
   - Şu an şifresiz (frontend-only)
   - Üretimde backend ile koruyun
   - Veya IP kısıtlaması ekleyin

3. **localStorage Güvenliği**
   - Hassas veri saklamayın
   - Şifreler, kredi kartları ASLA

4. **Güncellemeler**
   - Düzenli backup alın
   - Dependencies güncel tutun

---

## 🆘 Sorun Giderme

### Yaygın Sorunlar ve Çözümler

**Sayfa açılmıyor:**
- DNS propagasyonunu bekleyin (24-48 saat)
- HTTPS/HTTP kontrolü yapın
- Browser cache temizleyin

**Görseller görünmüyor:**
- Görsel URL'leri HTTPS mi kontrol edin
- CORS hatası var mı kontrol edin
- Görsel dosyaları yüklendi mi kontrol edin

**Admin paneli çalışmıyor:**
- localStorage aktif mi
- Browser console'da hata var mı
- Farklı browser'da test edin

**Mobilde düzgün görünmüyor:**
- Viewport meta tag var mı kontrol edin
- Responsive test yapın
- CSS media queries çalışıyor mu

---

## 📞 Destek

Deployment sırasında sorun yaşarsanız:

- 📧 E-posta: support@kivi.com.tr
- 💬 WhatsApp: +90 555 123 45 67
- 📄 README.md ve KULLANIM-KILAVUZU.md dosyalarına bakın

---

## ✨ Deployment Sonrası Yapılacaklar

### İlk 24 Saat

- [ ] Tüm sayfaları test edin
- [ ] Farklı cihazlarda açın
- [ ] Arkadaşlarınıza gösterin, feedback alın
- [ ] Google Search Console kurun
- [ ] Google Analytics kurun

### İlk Hafta

- [ ] Günlük ziyaretçi sayısını kontrol edin
- [ ] İletişim formundan test mesajı gönderin
- [ ] SEO optimizasyonu yapın
- [ ] Social media'da paylaşın

### İlk Ay

- [ ] Analytics raporlarını inceleyin
- [ ] İçerikleri güncelleyin
- [ ] Feedback'lere göre düzenleme yapın
- [ ] Yedek alın

---

**Başarılar! 🎉**

Siteniz artık canlı ve dünya çapında erişilebilir!

*Son Güncelleme: Ocak 2025*
