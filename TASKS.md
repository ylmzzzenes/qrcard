# 📋 MyVCF & QR — Görev Listesi (PRD'den Türetilmiş)

PRD versiyonu: 1.0  
Oluşturulma: 2024

---

## Faz 1 — MVP (Minimum Uygulanabilir Ürün)

### 1. Proje Kurulumu & Altyapı
- [x] **T1.1** Statik site projesi oluştur (HTML5 + Tailwind CSS).
- [x] **T1.2** VCF üretimi için kütüphane seç ve entegre et (`vcf.js` veya UTF-8 destekli manuel string birleştirme).
- [x] **T1.3** QR kod üretimi için kütüphane seç ve entegre et (`qrcode.js` veya `react-qr-code`).
- [x] **T1.4** Hosting ortamını belirle ve yapılandır (Vercel / Netlify / GitHub Pages).

### 2. Dinamik Form & Veri Girişi
- [x] **T2.1** Ana sayfa layout’u ve giriş ekranını tasarla (kullanıcı web sayfasına girdiğinde).
- [x] **T2.2** Dinamik form bileşenini oluştur: kullanıcı istediği alanları doldurabilsin, istemediklerini boş bırakabilsin.
- [x] **T2.3** Temel alanları ekle: Ad, Telefon, E-posta.
- [x] **T2.4** Sosyal medya alanlarını ekle: Instagram, LinkedIn, Twitter, GitHub, WhatsApp (hazır alanlar).

### 3. VCF & QR Üretimi (Client-Side)
- [x] **T3.1** Girilen form verisini standart `.vcf` (vCard) formatına dönüştür; UTF-8 destekli olsun.
- [x] **T3.2** VCF verisini hiçbir sunucuya göndermeden tamamen tarayıcıda işle (gizlilik gereksinimi).
- [x] **T3.3** Üretilen VCF verisini QR kod olarak encode et ve ekranda göster.
- [x] **T3.4** "QR Kod Oluştur" butonunu ekle ve tıklanınca önizleme/QR gösterim akışını bağla.

### 4. Önizleme & Paylaşım
- [x] **T4.1** (Opsiyonel) Kartvizit önizlemesi: kullanıcı veri girişinden sonra kartın nasıl görüneceğini görebilsin.
- [x] **T4.2** QR kod ekranı: oluşturulan QR’ı büyük ve net göster; paylaşım için uygun boyut.
- [x] **T4.3** VCF indirme seçeneği: kullanıcı `.vcf` dosyasını indirebilsin (rehbere aktarım için).

### 5. Kalite & Başarı Kriterleri
- [ ] **T5.1** QR kodun iOS ve Android kamera ile sorunsuz okunmasını test et.
- [ ] **T5.2** İndirilen VCF’in rehbere aktarımını test et; sosyal medya linkleri doğru gelsin.
- [ ] **T5.3** Sayfa yükleme süresini ölç; 2 saniyenin altında olacak şekilde optimize et.

---

## Faz 2 — Gelecek Planları

- [ ] **T6.1** vCard içine profil fotoğrafı ekleme desteği.
- [ ] **T6.2** QR kodun rengini ve stilini özelleştirme.
- [ ] **T6.3** Apple Wallet / Google Wallet kartı olarak ekleme özelliği.

---

## Özet

| Faz   | Görev Sayısı | Durum   |
|-------|--------------|--------|
| Faz 1 | 15           | Bekliyor |
| Faz 2 | 3            | Bekliyor |

**Not:** Tüm veri işleme client-side yapılmalı; sunucuya kişisel veri gönderilmemeli (PRD §2 – Veri Gizliliği).
