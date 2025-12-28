export const siteConfig = {
  business: {
    id: "lumiere-beaute-basic",
    type: "BeautySalon",
    legalName: "Lumière Beauté SPRL",
    vatNumber: "BE0123.456.789",
    streetAddress: "Rue du Bien-Être 12",
    postalCode: "5640",
    addressLocality: "Mettet",
    addressCountry: "BE",
    phone: "+32 471 12 34 56",
    email: "contact@lumiere-beaute.be",
    website: "https://lumiere-beaute.be",
    sameAs: [
      "https://www.facebook.com/lumierebeaute",
      "https://www.instagram.com/lumierebeaute"
    ]
  },
  brand: {
    name: "Lumière Beauté",
    baseline: "Rituels de soin personnalisés",
    job: "Institut de beauté",
    city: "Mettet",
    primaryColor: "#e91e63",
    secondaryColor: "#111827",
    backgroundColor: "#fdf8f9",
    textColor: "#111827",
    accentSoft: "rgba(233, 30, 99, 0.12)",
    logo: {
      src: "/images/logo.png",
      alt: "Lumière Beauté – Institut de beauté à Mettet"
    },
    theme: {
      layout: "basic-onepage",
      tone: "soft-glam"
    }
  },
  social: {
    facebook: "https://www.facebook.com/lumierebeaute",
    instagram: "https://www.instagram.com/lumierebeaute",
    whatsapp: null,
    tiktok: null
  },
  seo: {
    baseUrl: "https://lumiere-beaute.be",
    defaultTitle: "Lumière Beauté – Institut de beauté à Mettet",
    defaultDescription:
      "Institut de beauté à Mettet : soins du visage, massages, manucure et épilation dans un espace calme et chaleureux.",
    ogImage: "/images/og-lumiere-beaute.jpg"
  },
  sections: {
    hero: { enabled: true },
    about: { enabled: true },
    services: { enabled: true },
    gallery: { enabled: true },
    testimonials: { enabled: true },
    faq: { enabled: true },
    contact: { enabled: true }
  },
  navigation: [
    { label: "Accueil", href: "#hero" },
    { label: "À propos", href: "#about" },
    { label: "Soins", href: "#services" },
    { label: "Galerie", href: "#gallery" },
    { label: "Avis", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" }
  ],
  hero: {
    eyebrow: "Institut de beauté à Mettet",
    title: "Rituels de soin pour révéler votre lumière.",
    subtitle:
      "Soins du visage, massages, manucure et épilation dans un espace calme et chaleureux.",
    primaryCtaLabel: "Prendre rendez-vous",
    primaryCtaHref: "#contact",
    secondaryCtaLabel: "Découvrir les soins",
    secondaryCtaHref: "#services",
    image: {
    src: "/images/salon-1.jpg",
    alt: "Ambiance de l'institut de beauté"
  },
    highlightText: "Ouvert du mardi au samedi.",
    features: [
      "Diagnostic de peau offert",
      "Produits doux et sensoriels",
      "Cabines privatisées"
    ]
  },
  about: {
    title: "Un cocon dédié à votre bien-être",
    paragraphs: [
      "Lumière Beauté est un institut de proximité qui met l'accent sur l'écoute, le conseil et la douceur.",
      "Nous travaillons avec des produits respectueux de votre peau et de l'environnement pour des résultats visibles sans compromis.",
      "Chaque soin est personnalisé en fonction de vos besoins, de votre peau et de votre rythme de vie."
    ],
    callout: {
      title: "Notre promesse",
      items: [
        "Un accueil chaleureux et attentif",
        "Des conseils sur-mesure",
        "Une ambiance apaisante"
      ]
    }
  },
  services: {
    title: "Nos soins signature",
    intro:
      "Des rituels pensés pour vous offrir une pause, un résultat, et un vrai moment pour vous.",
    items: [
      {
        title: "Soin visage éclat",
        description:
          "Diagnostic, nettoyage profond, masque et massage pour réveiller l'éclat de votre peau.",
        duration: "60 min",
        price: "65€"
      },
      {
        title: "Massage relaxant",
        description:
          "Massage corps entier aux huiles chaudes pour relâcher les tensions et apaiser le mental.",
        duration: "75 min",
        price: "80€"
      },
      {
        title: "Beauté des mains",
        description:
          "Manucure complète, mise en forme, soin des cuticules et pose de vernis.",
        duration: "45 min",
        price: "40€"
      }
    ]
  },
  gallery: {
    title: "Une atmosphère douce et lumineuse",
    intro: "Un aperçu de l'institut et de l'ambiance qui vous attend.",
    images: [
      {
        src: "/images/salon-1.jpg",
        alt: "Cabine de soin cosy et tamisée."
      },
      {
        src: "/images/salon-2.jpg",
        alt: "Espace d'accueil chaleureux de l'institut."
      },
      {
        src: "/images/salon-8.jpg",
        alt: "Détails de produits de soins alignés sur une étagère."
      },
      {
        src: "/images/salon-3.jpg",
        alt: "Détails de produits de soins alignés sur une étagère."
      }
    ]
  },
  testimonials: {
    title: "Elles en parlent le mieux",
    rating: {
      average: 4.9,
      count: 37,
      source: "Google",
      url: "https://g.page/ton-lien-google-maps-avis"
    },
    items: [
      {
        name: "Laura",
        text: "Un vrai moment hors du temps. Ma peau n'a jamais été aussi belle et je me sens apaisée.",
        tag: "Soin visage"
      },
      {
        name: "Camille",
        text: "Le massage était incroyable, j'ai enfin réussi à déconnecter. Je reviendrai sans hésiter.",
        tag: "Massage relaxant"
      },
      {
        name: "Sophie",
        text: "Ambiance douce, professionnelle à l'écoute, on se sent tout de suite en confiance.",
        tag: "Cliente fidèle"
      }
    ]
  },
  faq: {
    title: "Questions fréquentes",
    items: [
      {
        question: "Dois-je réserver à l'avance ?",
        answer:
          "Oui, les soins se font uniquement sur rendez-vous afin de vous garantir un moment entièrement dédié."
      },
      {
        question: "Quels moyens de paiement acceptez-vous ?",
        answer:
          "Nous acceptons les paiements en espèces, par carte et via application bancaire."
      },
      {
        question: "Proposez-vous des bons cadeaux ?",
        answer:
          "Oui, des bons cadeaux sont disponibles à l'institut, pour le soin de votre choix ou le montant souhaité."
      }
    ]
  },
  contact: {
    title: "Contact & rendez-vous",
    intro:
      "Une question, une demande spécifique, ou envie de réserver un soin ? Écrivez-nous ou appelez directement.",
    phone: "+32 471 12 34 56",
    email: "contact@lumiere-beaute.be",
    address: "Rue du Bien-Être 12, 5640 Mettet",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Mettet&t=&z=13&ie=UTF8&iwloc=&output=embed",
    hours: [
      { label: "Mardi - Vendredi", value: "09:30 - 18:30" },
      { label: "Samedi", value: "09:00 - 14:00" }
    ]
  }
};
