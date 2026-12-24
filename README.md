# Senoş'un Başarıya Yolculuğu

Adli yargı hâkim ve savcı yardımcılığı sınavı için konu kartları, konu testleri ve turlu tekrar uygulaması. Kurulum gerektirmez: `index.html` dosyasını tarayıcıda açmak yeterlidir.

## Nasıl çalışır

- 12 ders, 161 konu. Her konuda çalışma kartları, "Notun tamamı" bölümü ve en az 56 soruluk bir havuz var.
- Kartlar notun 1138 sayfasındaki bütün metni içerir. Kapak, önsöz ve içindekiler ana sayfanın altındaki bağlantıdadır.
- Her test 50 sorudur. %85 ve üstü (en az 43 doğru) konuyu "öğrenildi" yapar, altında kalan konu sonraki tura saklanır.
- Tur bitince yalnızca kalan konular yeniden açılır; hepsi geçilene kadar böyle sürer.
- Testte önce son seferde yanlış yapılanlar, sonra olay soruları ve notta 2024-2025 işaretli bilgilerden gelen sorular öne alınır.
- İlerleme tarayıcıda (localStorage) saklanır. Ana sayfanın altından yedek alınabilir.

## Dosyalar

| Dosya | İçerik |
|---|---|
| `index.html`, `stil.css`, `app.js` | Uygulama. Geçme oranı ve soru sayısı `app.js` başındaki `GECME` ve `SORU` değerleridir. |
| `sena.js` | Sena karakteri. Saç, ten ve cübbe renkleri dosyanın başındaki `SENA_RENK` içindedir. |
| `data/index.js` | Ders ve konu listesi |
| `data/ders00.js` … `data/ders11.js` | Ders başına kartlar ve sorular (her konu bir `KONU(...)` satırı) |
| `img/` | Notun şema sayfaları |
| `font/` | Schibsted Grotesk yazı tipi (SIL Open Font License) |

## Kaynak ve izin

Kartlar ve sorular Bahadır Ustaoğlu'nun "Adli Hâkim ve Savcı Yardımcılığı Sınavlarına Yönelik Hızlı Tekrar Notları" (Kasım 2026) belgesinden üretildi ve yazarın izniyle yayınlanıyor. Notun hakları yazara aittir; yazarın izni olmadan kopyalanamaz ve satılamaz.

Sorular nottan otomatik üretildi; resmî sınav sorusu değildir. Güncel mevzuatla ayrıca doğrulanmalıdır.
