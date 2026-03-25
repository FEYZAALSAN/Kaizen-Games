export const SUPPORTED_LOCALES = ["tr", "en"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export type Dictionary = {
  site: {
    name: string;
    tagline: string;
    addressLine: string;
  };
  nav: {
    about: string;
    games: string;
    careers: string;
    contact: string;
  };
  common: {
    language: string;
    viewAll: string;
    backToTop: string;
    email: string;
    phone: string;
  };
  pages: {
    home: {
      title: string;
      heading: string;
      description: string;
      primaryCta: string;
      secondaryCta: string;
      highlightsTitle: string;
      journeyTitle: string;
      journeyLead: string;
      journeyNorthStar: string;
      journeySteps: {
        phase: string;
        title: string;
        body: string;
      }[];
      journeyBlenderTitle: string;
      journeyBlenderLead: string;
      journeyBlenderSlot: string;
      journeyCtaItch: string;
      journeyCtaContact: string;
    };
    about: {
      title: string;
      heading: string;
      description: string;
      valuesTitle: string;
      values: string[];
    };
    games: {
      title: string;
      heading: string;
      description: string;
      featuredTitle: string;
    };
    careers: {
      title: string;
      heading: string;
      description: string;
      rolesTitle: string;
      applyCta: string;
    };
    contact: {
      title: string;
      heading: string;
      description: string;
      detailsTitle: string;
      formTitle: string;
      nameLabel: string;
      emailLabel: string;
      messageLabel: string;
      sendButton: string;
      sendingButton: string;
      successTitle: string;
      successBody: string;
      warningEnv: string;
      errorTitle: string;
      required: string;
      invalidEmail: string;
      messageMin: string;
    };
  };
  footer: {
    copyright: string;
    links: {
      about: string;
      contact: string;
      careers: string;
    };
    followTitle: string;
    legal: {
      kvkk: string;
      privacy: string;
      terms: string;
      cookies: string;
      cookieSettings: string;
    };
  };
};

const dictionaries: Record<Locale, Dictionary> = {
  tr: {
    site: {
      name: "Kaizen Games Studio",
      tagline: "Uzun yıllar sürecek oyunlar inşa ediyoruz.",
      addressLine: "İstanbul / Türkiye",
    },
    nav: {
      about: "Hakkımızda",
      games: "Oyunlar",
      careers: "Kariyer",
      contact: "İletişim",
    },
    common: {
      language: "Dil",
      viewAll: "Tümünü Gör",
      backToTop: "Yukarı",
      email: "E-posta",
      phone: "Telefon",
    },
    pages: {
      home: {
        title: "Oyun Stüdyosu | Kaizen Games Studio",
        heading: "Oyuncular için, uzun yıllar yaşayacak dünyalar.",
        description:
          "Teknoloji ve yaratıcılığı bir araya getirerek; akıcı oynanış, güçlü görseller ve sürdürülebilir oyun tasarımı hedefliyoruz.",
        primaryCta: "Hakkımızda",
        secondaryCta: "İletişime Geç",
        highlightsTitle: "Odaklandığımız şeyler",
        journeyTitle: "Nerede olmak istiyoruz: hedefimiz",
        journeyLead:
          "Kariyer hedefim net: büyük stüdyolarda doğrudan değer üreten, üretime hazır işler çıkarmak. Yol haritam bilinçli adımlarla ilerliyor.",
        journeyNorthStar:
          "Dream Games ve benzeri ekiplerin aradığı kalite çubuğuna yaklaşmak; sadece fikir değil, kanıtlanmış oynanış ve güçlü görsel sunmak.",
        journeySteps: [
          {
            phase: "1 · Kimlik",
            title: "Kendimi ve yaklaşımımı netleştirmek",
            body: "Oyunlara dair bakışım, çalışma tarzım ve hangi problemleri çözmek istediğim—kısa ve öz bir çerçeve. Ziyaretçiye “kimle çalışacağını” ilk dakikada anlatmak.",
          },
          {
            phase: "2 · itch.io",
            title: "Bağımsız denemeler ve erken oyuncu teması",
            body: "Hızlı döngülerle denenen fikirler, yayınlanabilir küçük oyunlar ve geri bildirim. Portföyün “canlı kanıtı”: oynanabilir linkler.",
          },
          {
            phase: "3 · Blender · 3D",
            title: "Görsel gücü en öne almak",
            body: "Modelleme, materyal ve ışık ile karakter ve ortamları belirgin bir stil diline oturtmak. Bu katman, 2D kavramları sahnede tutarlı bir dünyaya taşıyor.",
          },
          {
            phase: "4 · Hedef",
            title: "Stüdyo kalitesinde teslim",
            body: "Büyük ekiplerin işe alım ve projelendirme süreçlerine doğrudan girebilecek seviyede, polish’li demolar ve net dokümantasyon.",
          },
        ],
        journeyBlenderTitle: "Blender ile 3B vitrin",
        journeyBlenderLead:
          "En güçlü izlenimi bırakan kısım burası: seçtiğin en iyi karelerle (render veya turntable) bu alanı doldur.",
        journeyBlenderSlot: "Render alanı · PNG veya WebP ekleyin",
        journeyCtaItch: "itch.io sayfam",
        journeyCtaContact: "İletişim",
      },
      about: {
        title: "Hakkımızda | Kaizen Games Studio",
        heading: "Fikirden yayına: sahiplenen bir ekip.",
        description:
          "Stüdyomuzda ekip çalışması, hızlı deneme ve öğrenme kültürü var. Ürettiğimiz her şey oyuncu deneyimini merkeze alıyor.",
        valuesTitle: "Değerlerimiz",
        values: [
          "Sürekli iyileştirme (Kaizen)",
          "Oyuncu deneyimi önceliği",
          "Şeffaf iletişim ve sorumluluk",
          "Kalite odaklı teslimat",
        ],
      },
      games: {
        title: "Oyunlarımız | Kaizen Games Studio",
        heading: "Gelecek vaat eden oyunlar: yaklaşımımız net.",
        description:
          "Her oyunda hedefimiz; ilgi çekici döngüler, net hedefler ve zamanla derinleşen içerik.",
        featuredTitle: "Öne çıkanlar",
      },
      careers: {
        title: "Kariyer | Kaizen Games Studio",
        heading: "Ürün gelişimine doğrudan katkı ver.",
        description:
          "Hızlı büyüyen bir stüdyoda çalışmak, yeni fikirleri denemek ve ekiple birlikte somut etki yaratmak isteyenlere kapımız açık.",
        rolesTitle: "Açık Pozisyonlar",
        applyCta: "İletişime geç",
      },
      contact: {
        title: "İletişim | Kaizen Games Studio",
        heading: "Bir fikrin var mı? Konuşalım.",
        description:
          "Oyun önerileri, iş ortaklığı veya kariyer başvuruları için bize yazın. Mesajınız ekip arkadaşlarımız tarafından değerlendirilir.",
        detailsTitle: "İletişim Bilgileri",
        formTitle: "Mesaj Gönder",
        nameLabel: "Ad Soyad",
        emailLabel: "E-posta",
        messageLabel: "Mesaj",
        sendButton: "Gönder",
        sendingButton: "Gönderiliyor...",
        successTitle: "Mesajınız alındı",
        successBody:
          "Teşekkürler. Mesajınız gönderildi. (Eğer SMTP ayarları yoksa, istek loglara düşer.)",
        warningEnv:
          "SMTP ayarları bulunamadı; mesaj gönderimi yerine sunucu loglarına yazıldı.",
        errorTitle: "Gönderim başarısız",
        required: "Zorunlu alan",
        invalidEmail: "Geçerli bir e-posta girin",
        messageMin: "Mesaj en az 10 karakter olmalı",
      },
    },
    footer: {
      copyright: "Tüm hakları saklıdır.",
      links: {
        about: "Hakkımızda",
        contact: "İletişim",
        careers: "Kariyer",
      },
      followTitle: "BİZİ TAKİP EDİN",
      legal: {
        kvkk: "KVKK",
        privacy: "Gizlilik Bildirimi",
        terms: "Kullanım Şartları",
        cookies: "Çerezler",
        cookieSettings: "Çerez Ayarları",
      },
    },
  },
  en: {
    site: {
      name: "Kaizen Games Studio",
      tagline: "We build games that last for years.",
      addressLine: "Istanbul / Turkey",
    },
    nav: {
      about: "About",
      games: "Games",
      careers: "Careers",
      contact: "Contact",
    },
    common: {
      language: "Language",
      viewAll: "View all",
      backToTop: "Top",
      email: "Email",
      phone: "Phone",
    },
    pages: {
      home: {
        title: "Game Studio | Kaizen Games Studio",
        heading: "Worlds built for players, built to last.",
        description:
          "We combine technology and creativity to deliver smooth gameplay, strong visuals, and sustainable game design.",
        primaryCta: "About us",
        secondaryCta: "Get in touch",
        highlightsTitle: "What we focus on",
        journeyTitle: "Where we’re headed — our goal",
        journeyLead:
          "My aim is straightforward: ship production-ready work that big studios can put straight into the pipeline. The path is deliberate, step by step.",
        journeyNorthStar:
          "Reach the quality bar teams like Dream Games expect—not just ideas, but proven gameplay loops and standout visuals.",
        journeySteps: [
          {
            phase: "1 · Identity",
            title: "A clear snapshot of who I am",
            body: "How I think about games, how I work, and the problems I want to solve—short and specific so visitors know who they’re hiring.",
          },
          {
            phase: "2 · itch.io",
            title: "Indie experiments and early player contact",
            body: "Fast iteration, shippable small games, and real feedback. Playable links are living proof on the portfolio.",
          },
          {
            phase: "3 · Blender · 3D",
            title: "Leading with visual craft",
            body: "Modeling, materials, and lighting to give characters and environments a cohesive style—turning concepts into a believable world.",
          },
          {
            phase: "4 · Target",
            title: "Studio-grade delivery",
            body: "Polished demos and clear documentation at a level hiring teams and production can rely on immediately.",
          },
        ],
        journeyBlenderTitle: "Blender 3D showcase",
        journeyBlenderLead:
          "This is your hero moment: feature your best frames (still renders or turntables) in the slots below.",
        journeyBlenderSlot: "Render slot · add PNG or WebP",
        journeyCtaItch: "My itch.io",
        journeyCtaContact: "Contact",
      },
      about: {
        title: "About | Kaizen Games Studio",
        heading: "From idea to release: an ownership mindset.",
        description:
          "Our studio culture is all about teamwork, rapid iteration, and continuous learning. Everything we ship is built around player experience.",
        valuesTitle: "Our values",
        values: [
          "Continuous improvement (Kaizen)",
          "Player experience first",
          "Transparent communication & ownership",
          "Quality-focused delivery",
        ],
      },
      games: {
        title: "Games | Kaizen Games Studio",
        heading: "Promising titles with a clear approach.",
        description:
          "Our goal is to craft engaging loops, clear goals, and content that deepens over time.",
        featuredTitle: "Featured",
      },
      careers: {
        title: "Careers | Kaizen Games Studio",
        heading: "Contribute directly to product evolution.",
        description:
          "If you want to work in a fast-growing studio, test new ideas, and create tangible impact with your team, you’ll feel at home here.",
        rolesTitle: "Open Roles",
        applyCta: "Contact us",
      },
      contact: {
        title: "Contact | Kaizen Games Studio",
        heading: "Got an idea? Let’s talk.",
        description:
          "For partnerships, career opportunities, or game suggestions, send us a message. Our team reviews every submission.",
        detailsTitle: "Contact Details",
        formTitle: "Send a message",
        nameLabel: "Full name",
        emailLabel: "Email",
        messageLabel: "Message",
        sendButton: "Send",
        sendingButton: "Sending...",
        successTitle: "Message received",
        successBody:
          "Thanks! Your message was submitted. (If SMTP isn’t configured, it will be written to server logs.)",
        warningEnv:
          "SMTP settings were not found; the request was logged instead of sending an email.",
        errorTitle: "Submission failed",
        required: "Required",
        invalidEmail: "Please enter a valid email",
        messageMin: "Message must be at least 10 characters",
      },
    },
    footer: {
      copyright: "All rights reserved.",
      links: {
        about: "About",
        contact: "Contact",
        careers: "Careers",
      },
      followTitle: "FOLLOW US",
      legal: {
        kvkk: "KVKK",
        privacy: "Privacy Notice",
        terms: "Terms of Use",
        cookies: "Cookies",
        cookieSettings: "Cookie Settings",
      },
    },
  },
};

export function getDictionary(locale: string): Dictionary {
  if (locale === "en") return dictionaries.en;
  return dictionaries.tr;
}

export function normalizeLocale(locale: string | undefined): Locale {
  if (locale === "en") return "en";
  return "tr";
}

