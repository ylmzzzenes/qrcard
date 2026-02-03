# MyVCF & QR Generator

Bu proje, **Future Talent Program 2026** kapsamında aldığım **“YZ ile Ürün Geliştirme | App-preneur”** dersinde öğrendiklerimi pratiğe dökmek için geliştirdiğim basit bir dijital kartvizit (VCF) ve QR üreticisidir.

##  Amaç
- Kullanımı kolay bir dijital kartvizit arayüzü oluşturmak  
- Girilen bilgilerden anlık **VCF (vCard)** üretmek  
- Oluşturulan kartviziti **QR kod** ile paylaşılabilir hale getirmek  
- Süreçte Cursor ve Gemini gibi AI araçlarını aktif kullanarak küçük ama işleyen bir **MVP** çıkarmak  

##  Kullandığım AI araçları
- **Cursor AI:** Kod yazımını hızlandırmak ve proje yapısını toparlamak için  
- **Google Gemini:** Özellikle mantık hatalarında (QR kütüphanesi entegrasyonu vb.) yönlendirme almak için  

##  Özellikler
- **Dinamik VCF üretimi:** Formdan alınan verilerle anlık vCard oluşturur  
- **Canlı QR önizleme:** Bilgiler değiştikçe QR kod otomatik güncellenir  
- **Client-side çalışma:** Tüm işlemler tarayıcıda yapılır, veri sunucuya gönderilmez  

## Çalıştırma
Bu proje statik bir web sayfasıdır.

1. Proje klasörünü VS Code ile açın  
2. `index.html` dosyasını **Live Server** ile çalıştırın  
3. Formu doldurun → QR ve önizleme otomatik güncellenecektir  

##  Not
Bu çalışma, **Future Talent Program 2026** sürecimde yaptığım uygulamalardan biridir.
