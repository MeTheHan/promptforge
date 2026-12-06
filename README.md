# PromptForge — 0$ Bütçeli Açık Kaynak AI Prompt Generator

**PromptForge**, ChatGPT, Claude, Gemini, Midjourney, Flux, DALL-E, Cursor ve pazarlama içerikleri için geliştirilmiş **MIT lisanslı, 0$ bütçeli ve hibrit** bir AI Prompt oluşturucudur.

## Neden 0$ Bütçe Dostu?

- **Sıfır Veritabanı Maliyeti:** Kayıtlı prompt geçmişi, favoriler ve BYOK ayarları doğrudan tarayıcının `localStorage` alanında saklanır.
- **Hibrit Motor:** API anahtarı olmadan bile akıllı şablon motoru + anlık kalite puanlayıcı + yerel iyileştirici sıfır limitle çalışır.
- **Ücretsiz AI Katmanı + BYOK:** İster sunucuya ücretsiz bir **Google Gemini** veya **Groq** API anahtarı ekle, ister ziyaretçilerin kendi ücretsiz anahtarlarını (BYOK) güvenle bağlamasına izin ver.
- **Ücretsiz Hosting:** Vercel Hobby veya Cloudflare üzerinde tamamen ücretsiz yayınlanabilir.

## Özellikler

- **4 Uzman Kategori:** Genel Sohbet (`ChatGPT/Claude/Gemini`), Görsel Üretimi (`Midjourney/Flux/DALL-E`), Yazılım & Kodlama (`Cursor/Copilot`), Pazarlama & İçerik (`SEO/LinkedIn/X/Reels`).
- **24 İleri Düzey Şablon & `{{değişken}}` Motoru:** Red Team, Tree-of-Thought, YC SaaS Doğrulayıcı, OWASP Denetçi, ADR Mimari, Anamorfik 35mm Sinema, Conversion Copy ve daha fazlası — değişken alanları otomatik forma dönüşür.
- **Sade Arayüz (Aşamalı Gösterim):** Karmaşık ayarlar varsayılan olarak gizlidir; tek tıkla açılır.
- **Anlık Kalite Skoru (0–100):** Eksik alanları kompakt tek satırda gösterir.
- **4 AI Güçlendirme Modu:** Detaylandır, Kısa & Net, EN + Optimize, Sistem Promptu.
- **Geçmiş, Favoriler & Markdown İndirme:** Tek tıkla kopyala, kaydet veya `.md` olarak indir.

## Yerel Kurulum

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:3000` adresini aç.

### Opsiyonel: Ücretsiz Sunucu AI Anahtarı Ekleme

`.env.example` dosyasını `.env.local` olarak kopyalayıp ücretsiz bir anahtar ekleyebilirsin:

- **Google Gemini (Ücretsiz):** https://aistudio.google.com/apikey → `GEMINI_API_KEY`
- **Groq (Ücretsiz):** https://console.groq.com/keys → `GROQ_API_KEY`
- **OpenRouter (Ücretsiz modeller):** https://openrouter.ai/keys → `OPENROUTER_API_KEY`

## Ücretsiz Yayınlama (Deploy)

1. Projeyi GitHub'a yükle.
2. [Vercel](https://vercel.com) veya [Cloudflare Pages](https://pages.cloudflare.com) hesabını GitHub ile bağlayıp repoyu seç.
3. (Opsiyonel) Environment Variables bölümüne `GEMINI_API_KEY` veya `GROQ_API_KEY` ekle.
4. **Deploy** butonuna bas — 0$ maliyetle yayında!

## Lisans

Bu proje [MIT Lisansı](./LICENSE) altında açık kaynak olarak sunulmaktadır.
