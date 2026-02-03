# 📄 Product Requirements Document (PRD): MyVCF & QR

## 1. Ürün Vizyonu
Kullanıcıların fiziksel kartvizit taşıma zorunluluğunu ortadan kaldıran, tamamen dijital, hızlı ve gizlilik odaklı bir iletişim paylaşım aracı oluşturmak.

---

## 2. Temel Özellikler (MVP - Minimum Uygulanabilir Ürün)
* **Dinamik Form:** Kullanıcının istediği alanları doldurabildiği, istemediklerini boş bırakabildiği esnek yapı.
* **Sosyal Medya Entegrasyonu:** Instagram, LinkedIn, Twitter, GitHub ve WhatsApp linkleri için hazır alanlar.
* **Anlık VCF Üretimi:** Girilen verilerin anında standart `.vcf` formatına dönüştürülmesi.
* **QR Kod Paylaşımı:** Üretilen VCF verisinin bir QR kod içine gömülmesi ve karşı tarafça taranabilmesi.
* **Veri Gizliliği:** Verilerin hiçbir sunucuya kaydedilmeden tamamen tarayıcı üzerinde (Client-side) işlenmesi.

---

## 3. Kullanıcı Akışı (User Flow)
1. **Giriş:** Kullanıcı web sayfasına girer.
2. **Veri Girişi:** Ad, Tel, E-posta ve Sosyal Medya linklerini doldurur.
3. **Önizleme (Opsiyonel):** Kartvizitinin nasıl görüneceğini kontrol eder.
4. **Oluştur:** "QR Kod Oluştur" butonuna basar.
5. **Paylaşım:** QR kodu arkadaşına gösterir veya ekran görüntüsü alır.

---

## 4. Teknik Detaylar & Gereksinimler

### Frontend
- **Framework:** HTML5, Tailwind CSS (Hızlı ve şık tasarım için).
- **Mantık Katmanı:** Vanilla JavaScript veya React.

### Kütüphaneler (Önerilen)
- **VCF Üretimi:** `vcf.js` veya manuel String birleştirme (UTF-8 destekli).
- **QR Üretimi:** `qrcode.js` veya `react-qr-code`.

### Hosting
- **Platform:** Vercel, Netlify veya GitHub Pages (Statik bir site olacağı için tamamen ücretsiz).

---

## 5. Başarı Kriterleri
- Oluşturulan QR kodun hem iOS hem de Android kameraları tarafından sorunsuz tanınması.
- VCF dosyası indirildiğinde rehbere tüm sosyal medya linklerinin doğru şekilde aktarılması.
- Sayfa yükleme süresinin 2 saniyenin altında olması.

---

## 6. Gelecek Planları (Faz 2)
- [ ] vCard içine Profil Fotoğrafı ekleme desteği.
- [ ] QR kodun rengini ve stilini özelleştirme.
- [ ] Apple Wallet / Google Wallet kartı olarak ekleme özelliği.

---
**Hazırlayan:** [İsminiz/Appreneur Adayı]  
**Versiyon:** 1.0  
**Tarih:** 2024