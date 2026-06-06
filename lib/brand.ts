/**
 * Brand & content configuration — single source of truth for every visible
 * string. Edit this file to rebrand. See ../AGENTS.md.
 */

import type { SeedName } from "@cimplify/sdk/testing/suite";

export interface BrandSocial {
  label: string;
  href: string;
  icon?: "instagram" | "x" | "tiktok" | "facebook" | "youtube" | "linkedin" | "whatsapp";
}

export interface BrandFaqEntry { q: string; a: string }
export interface BrandFaqSection { title: string; items: BrandFaqEntry[] }
export interface BrandPolicySection {
  heading: string;
  body: string | { intro: string; bullets: string[] };
}
export interface BrandSitemapSection { title: string; links: { label: string; href: string }[] }
export interface BrandImage { src: string; alt: string }
export interface BrandHomeCategory extends BrandImage { label: string; href: string }
export interface BrandHome {
  categories: BrandHomeCategory[];
  newWorld: {
    eyebrow: string; title: string; ctaLabel: string; ctaHref: string; image: BrandImage;
  };
  story: {
    eyebrow: string; title: string; body: string; ctaLabel: string; ctaHref: string; image: BrandImage;
  };
  social: { eyebrowLinks: { label: string; href: string }[]; title: string; images: BrandImage[] };
}

export interface Brand {
  name: string;
  shortName: string;
  microTag: string;
  description: string;
  schemaType:
    | "Store" | "Bakery" | "Restaurant" | "BeautySalon"
    | "GroceryStore" | "LocalBusiness" | "Organization";
  currency: string;
  locale: string;
  contact: {
    address: string; streetAddress: string; city: string; countryCode: string;
    phone: string; phoneTel: string; email: string; privacyEmail: string;
    supportEmail?: string; businessEmail?: string; hours: string;
  };
  socials: BrandSocial[];
  header: { nav: { label: string; href: string }[] };
  hero: {
    badge: string; title: string; subtitle: string;
    primaryCtaLabel: string;
    secondaryCtaLabel?: string; secondaryCtaHref?: string;
  };
  trustItems?: { label: string; value: string; description: string; iconKey: string }[];
  brandStrip?: { headline: string; brands: string[] };
  promo?: { badge: string; title: string; body: string; ctaLabel: string; ctaHref: string };
  tradeIn?: {
    eyebrow: string; title: string; body: string;
    primaryCtaLabel: string; primaryCtaHref: string;
    secondaryCtaLabel: string; secondaryCtaHref: string;
    steps: { step: string; title: string; body: string }[];
  };
  newsletter: {
    eyebrow: string; title: string; body: string; placeholder: string;
    submitLabel: string; successLabel: string;
  };
  about: {
    eyebrow: string; title: string; paragraphs: string[];
    sections: { heading: string; body: string }[];
  };
  faq: {
    eyebrow: string; title: string; sections: BrandFaqSection[];
    contactPrompt: string; contactEmail: string;
  };
  terms: { eyebrow: string; title: string; lastUpdated: string; sections: BrandPolicySection[] };
  privacy: { eyebrow: string; title: string; lastUpdated: string; sections: BrandPolicySection[] };
  shipping: { eyebrow: string; title: string; lastUpdated: string; sections: BrandPolicySection[] };
  returns: { eyebrow: string; title: string; lastUpdated: string; sections: BrandPolicySection[] };
  accessibility: { eyebrow: string; title: string; lastUpdated: string; sections: BrandPolicySection[] };
  account: {
    loginEyebrow: string; loginTitle: string; loginSubtitle: string;
    signupEyebrow: string; signupTitle: string; signupSubtitle: string;
    accountEyebrow: string; accountTitle: string;
  };
  contactPage: {
    eyebrow: string; title: string; body: string;
    reasons: string[];
    directLines: { label: string; value: string; href: string }[];
  };
  trackOrder: { eyebrow: string; title: string; body: string };
  footer: {
    blurb: string; sitemap: BrandSitemapSection[];
    poweredBy?: { label: string; href: string };
  };
  assets: { logo: BrandImage; hero: BrandImage };
  home: BrandHome;
  llms: { summary: string };
  mock: { seed: SeedName; businessId: string };
}

export const brand: Brand = {
  name: "World Genius",
  shortName: "Worldg3nius",
  microTag: "WORLD IN OUR EYES",
  description:
    "Ghanaian streetwear, premium jerseys, graphic t-shirts, and accessories for bold creative nonconformists.",
  schemaType: "Store",

  currency: "GHS",
  locale: "en_GH",

  contact: {
    address: "Accra, Ghana",
    streetAddress: "Accra",
    city: "Accra",
    countryCode: "GH",
    phone: "+233 244 000 000",
    phoneTel: "+233244000000",
    email: "hello@worldg3nius.org",
    privacyEmail: "privacy@worldg3nius.org",
    supportEmail: "support@worldg3nius.org",
    hours: "Online always",
  },

  socials: [
    { label: "Instagram", href: "https://instagram.com/worldg3nius", icon: "instagram" },
    { label: "X", href: "https://x.com/worldg3nius_", icon: "x" },
    { label: "TikTok", href: "https://www.tiktok.com/@worldg3nius_", icon: "tiktok" },
  ],

  header: {
    nav: [
      { label: "Shop All", href: "/shop" },
      { label: "New Arrivals", href: "/collections/new-arrivals" },
      { label: "Bags", href: "/categories/bags" },
      { label: "Jerseys", href: "/categories/jerseys" },
      { label: "Hats", href: "/categories/hats" },
      { label: "Bottoms", href: "/categories/bottoms" },
      { label: "T-Shirts", href: "/categories/t-shirts" },
    ],
  },

  hero: {
    badge: "Born in Ghana",
    title: "Born in Ghana,\nMade for the World",
    subtitle:
      "Premium jerseys, graphic tees, and accessories for the bold, creative, nonconforming world.",
    primaryCtaLabel: "Shop Now",
    secondaryCtaLabel: "New Arrivals",
    secondaryCtaHref: "/collections/new-arrivals",
  },

  trustItems: [
    {
      label: "Shipping",
      value: "Worldwide delivery",
      description: "Streetwear from Ghana to the world.",
      iconKey: "delivery",
    },
    {
      label: "Returns",
      value: "Easy support",
      description: "Help with sizing, orders, and exchanges.",
      iconKey: "warranty",
    },
    {
      label: "Sizing",
      value: "Streetwear fit",
      description: "Jerseys, tees, bottoms, hats, and bags.",
      iconKey: "verified",
    },
    {
      label: "Made",
      value: "Ghana born",
      description: "African culture with a global point of view.",
      iconKey: "support",
    },
  ],

  brandStrip: {
    headline: "World in our eyes",
    brands: ["JERSEYS", "GRAPHIC TEES", "BAGS", "HATS", "BOTTOMS", "ACCESSORIES"],
  },

  promo: {
    badge: "The 5th Anniversary",
    title: "The New World",
    body: "A new chapter of Ghanaian streetwear built for a global community of youthful entrepreneurs and creative nonconformists.",
    ctaLabel: "Explore New Arrivals",
    ctaHref: "/shop",
  },

  tradeIn: {
    eyebrow: "Be a G3nius",
    title: "Join the world.\nWear the story.",
    body: "WORLDG3NIUS is a community for people who dare to be different. Every piece carries African culture forward through streetwear and storytelling.",
    primaryCtaLabel: "Shop the world",
    primaryCtaHref: "/about",
    secondaryCtaLabel: "Our story",
    secondaryCtaHref: "/faq",
    steps: [
      { step: "01", title: "Born in Ghana", body: "A brand rooted in African creativity and cultural pride." },
      { step: "02", title: "Made for the world", body: "Streetwear designed for a global community." },
      { step: "03", title: "Be a G3nius", body: "Wear the story. Move different. Build boldly." },
    ],
  },

  newsletter: {
    eyebrow: "Join the world",
    title: "Exclusive drops, early access.",
    body: "Subscribe for exclusive drops, early access, and 10% off your first order.",
    placeholder: "you@email.com",
    submitLabel: "Subscribe",
    successLabel: "Subscribed",
  },

  about: {
    eyebrow: "Our Story",
    title: "Born in Ghana,\nMade for the World",
    paragraphs: [
      "World Genius is a Ghanaian apparel brand founded in 2021 to redefine African fashion through distinctive streetwear and storytelling.",
      "The brand produces premium jerseys, graphic t-shirts, and accessories for bold creatives, nonconformists, and youthful entrepreneurs.",
      "WORLDG3NIUS exists to put African culture on the global map, one piece and one story at a time.",
    ],
    sections: [
      {
        heading: "The community",
        body: "A global community for those who dare to be different, build boldly, and carry culture forward.",
      },
      {
        heading: "The product",
        body: "Premium jerseys, graphic tees, accessories, and streetwear essentials designed with a strong visual identity.",
      },
      {
        heading: "The mission",
        body: "To turn African culture into a global fashion language without losing the energy of home.",
      },
    ],
  },

  faq: {
    eyebrow: "Q&A",
    title: "Things people ask.",
    sections: [
      {
        title: "Sizing & fit",
        items: [
          {
            q: "How do I find my size?",
            a: "Check the product page and size guide before ordering. WORLDG3NIUS pieces are streetwear-led, so some fits may feel relaxed or oversized.",
          },
          {
            q: "What do you sell?",
            a: "Premium jerseys, graphic t-shirts, hats, bags, bottoms, and accessories.",
          },
          {
            q: "What if it doesn't fit?",
            a: "Contact support with your order number and sizing issue. We will help with the next best step based on item condition and availability.",
          },
        ],
      },
      {
        title: "Shipping & delivery",
        items: [
          {
            q: "How fast is shipping?",
            a: "Delivery timelines depend on destination and carrier availability. Tracking is shared after dispatch.",
          },
          {
            q: "Do you ship to my country?",
            a: "WORLDG3NIUS is made for a global community. Enter your delivery details at checkout to see available shipping options.",
          },
          {
            q: "Customs and duties?",
            a: "International customers may be responsible for customs, duties, or local taxes charged by their country.",
          },
        ],
      },
      {
        title: "Drops & restocks",
        items: [
          {
            q: "Will you restock my size?",
            a: "Some pieces may restock and others may stay limited. Join the newsletter and follow WORLDG3NIUS for release updates.",
          },
          {
            q: "How do I find out about the next drop?",
            a: "Subscribe to the list and follow @worldg3nius on Instagram, X, and TikTok.",
          },
          {
            q: "Do you ever do collabs?",
            a: "For collaborations, press, or community projects, contact the team directly.",
          },
        ],
      },
      {
        title: "Returns",
        items: [
          {
            q: "What's your return policy?",
            a: "Items must be unworn, unused, and returned with original tags and packaging where applicable.",
          },
          {
            q: "How do I start a return?",
            a: "Email support@worldg3nius.org with your order number and reason for return.",
          },
        ],
      },
    ],
    contactPrompt: "Anything else? Email",
    contactEmail: "support@worldg3nius.org",
  },

  terms: {
    eyebrow: "Terms of service",
    title: "Terms of Service",
    lastUpdated: "6 June 2026",
    sections: [
      {
        heading: "1. Who we are",
        body: "World Genius (\"we\", \"us\") is a Ghanaian apparel brand. By placing an order on this site, you agree to these terms.",
      },
      {
        heading: "2. Products",
        body: "We sell apparel and accessories, including jerseys, graphic t-shirts, hats, bags, and bottoms. Availability may change without notice.",
      },
      {
        heading: "3. Pricing and payment",
        body: "Prices are shown in the storefront currency unless otherwise stated. Payment is taken at checkout via available payment methods.",
      },
      {
        heading: "4. Shipping",
        body: "Shipping options, timelines, and rates are shown at checkout. International customs and duties may be charged by the destination country.",
      },
      {
        heading: "5. Returns",
        body: "Returned items must be unworn, unused, and in original condition with tags and packaging where applicable.",
      },
      {
        heading: "6. Intellectual property",
        body: "WORLDG3NIUS graphics, logos, artwork, product designs, photography, and copy are protected brand assets. Reproduction or commercial use without permission is prohibited.",
      },
      {
        heading: "7. Liability",
        body: "Our maximum liability for any order is the value of that order. We're not liable for indirect or consequential losses.",
      },
      {
        heading: "8. Governing law",
        body: "These terms are governed by the laws of Ghana. Disputes are resolved in the courts of Greater Accra.",
      },
      {
        heading: "9. Contact",
        body: "Questions? Email hello@worldg3nius.org.",
      },
    ],
  },

  privacy: {
    eyebrow: "Privacy",
    title: "Privacy Policy",
    lastUpdated: "6 June 2026",
    sections: [
      {
        heading: "What we collect",
        body: "Order details such as name, email, phone, delivery address, and checkout details needed to fulfil your order. We do not store full card details on our servers.",
      },
      {
        heading: "How we use it",
        body: {
          intro: "We use your data to:",
          bullets: [
            "Process, fulfil, and ship your order.",
            "Send order updates by SMS and email.",
            "Send product and drop announcements if you opted in.",
            "Improve the storefront and customer experience.",
          ],
        },
      },
      {
        heading: "Who we share it with",
        body: "Shipping providers, payment processors, and email/SMS services where needed to complete your order. We do not sell personal data.",
      },
      {
        heading: "Cookies",
        body: "Strictly-necessary cookies for cart and session, plus optional analytics (toggleable in our cookie banner).",
      },
      {
        heading: "Your rights",
        body: "You may request access, correction, or deletion of your personal data by emailing privacy@worldg3nius.org.",
      },
      {
        heading: "Retention",
        body: "Order records: 7 years (tax law). Marketing list: until you unsubscribe.",
      },
    ],
  },

  shipping: {
    eyebrow: "Shipping",
    title: "Shipping",
    lastUpdated: "6 June 2026",
    sections: [
      { heading: "Worldwide delivery", body: "Shipping options and estimated delivery times are shown at checkout based on destination." },
      { heading: "Customs & duties", body: "International duties, taxes, and import fees may be charged by your country and are the customer's responsibility." },
      { heading: "Processing", body: "Orders are prepared after payment confirmation. You will receive updates when your order ships." },
      { heading: "Tracking", body: "Tracking information is sent by email or SMS when available." },
    ],
  },

  returns: {
    eyebrow: "Returns",
    title: "Returns & Exchanges",
    lastUpdated: "6 June 2026",
    sections: [
      { heading: "Eligibility", body: "Items must be unworn, unused, and returned with original tags and packaging where applicable." },
      { heading: "Worldwide", body: "Return shipping availability and cost depend on your destination and reason for return." },
      { heading: "Final sale", body: "Items marked final sale, worn items, and customized pieces may not be returnable." },
      { heading: "How to start", body: "Email support@worldg3nius.org with your order number and reason for return." },
    ],
  },

  accessibility: {
    eyebrow: "Accessibility",
    title: "Accessibility Statement",
    lastUpdated: "6 June 2026",
    sections: [
      { heading: "Our commitment", body: "We aim for WCAG 2.1 AA on this site, tested on each release." },
      { heading: "What we've done", body: { intro: "Specifically, we've:", bullets: [
        "Maintained a minimum 4.5:1 contrast on body text.",
        "Ensured every interactive element is keyboard-reachable.",
        "Provided alt text on key product and editorial imagery.",
        "Respected `prefers-reduced-motion` for the homepage editorial transitions.",
      ] } },
      { heading: "Reporting issues", body: "Email accessibility@worldg3nius.org. We aim to respond within 5 business days." },
    ],
  },

  account: {
    loginEyebrow: "Welcome back",
    loginTitle: "Sign in to WORLDG3NIUS",
    loginSubtitle: "Track orders, manage your details, and move faster at checkout.",
    signupEyebrow: "Welcome",
    signupTitle: "Create your account",
    signupSubtitle: "Get faster checkout, order history, and first access to new drops.",
    accountEyebrow: "Your account",
    accountTitle: "Welcome back",
  },

  contactPage: {
    eyebrow: "Contact",
    title: "Talk to WORLDG3NIUS.",
    body: "Order question, sizing help, collaboration pitch, or press request - message the team.",
    reasons: ["General question", "An order issue", "Sizing help", "Returns / exchanges", "Press / collabs", "Wholesale"],
    directLines: [
      { label: "Email", value: "support@worldg3nius.org", href: "mailto:support@worldg3nius.org" },
      { label: "Phone", value: "+233 244 000 000", href: "tel:+233244000000" },
    ],
  },

  trackOrder: {
    eyebrow: "Track an order",
    title: "Where's my order?",
    body: "Enter your order number and the email used at checkout to see the latest order status.",
  },

  footer: {
    blurb:
      "World In Our Eyes",
    sitemap: [
      {
        title: "Shop",
        links: [
          { label: "All products", href: "/shop" },
          { label: "New Arrivals", href: "/collections/new-arrivals" },
          { label: "Jerseys", href: "/categories/jerseys" },
          { label: "T-Shirts", href: "/categories/t-shirts" },
          { label: "Bags", href: "/categories/bags" },
        ],
      },
      {
        title: "Help",
        links: [
          { label: "Contact Us", href: "/contact" },
          { label: "Shipping", href: "/shipping" },
          { label: "Returns", href: "/returns" },
          { label: "FAQ", href: "/faq" },
          { label: "Size Guide", href: "/size-guide" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About Us", href: "/about" },
          { label: "Track Order", href: "/track-order" },
          { label: "Privacy Policy", href: "/privacy" },
          { label: "Terms of Service", href: "/terms" },
        ],
      },
      {
        title: "Account",
        links: [
          { label: "Sign in", href: "/login" },
          { label: "Create account", href: "/signup" },
          { label: "Your orders", href: "/account/orders" },
        ],
      },
    ],
    poweredBy: { label: "Cimplify", href: "https://app.cimplify.io" },
  },

  assets: {
    logo: {
      src: "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780488001/sapjgimpwwkgea2kxs7o.png",
      alt: "WORLDG3NIUS logo",
    },
    hero: {
      src: "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780745082/hcbz1tfihojkcwpf5utc.jpg",
      alt: "WORLDG3NIUS hero editorial",
    },
  },

  home: {
    categories: [
      {
        label: "Bags",
        href: "/categories/bags",
        src: "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780488107/lf1dafvzwbbkrbbggcmp.png",
        alt: "WORLDG3NIUS bags",
      },
      {
        label: "Jerseys",
        href: "/categories/jerseys",
        src: "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780744669/t4fqnudstynlkhnvhylv.jpg",
        alt: "WORLDG3NIUS jerseys",
      },
      {
        label: "Hats",
        href: "/categories/hats",
        src: "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780744676/efimqhvxjdwxjuv1mdze.jpg",
        alt: "WORLDG3NIUS hats",
      },
      {
        label: "Bottoms",
        href: "/categories/bottoms",
        src: "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780745442/a9b6dxeusej66x6tq6lg.png",
        alt: "WORLDG3NIUS bottoms",
      },
      {
        label: "T-Shirts",
        href: "/categories/t-shirts",
        src: "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780744672/at0oaxhsoqq6ry7e3zia.jpg",
        alt: "WORLDG3NIUS t-shirts",
      },
    ],
    newWorld: {
      eyebrow: "The 5th Anniversary",
      title: "The New World",
      ctaLabel: "Explore New Arrivals",
      ctaHref: "/collections/new-arrivals",
      image: {
        src: "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780487746/hdcq5hf7k5mwhbfgiv7r.png",
        alt: "The New World campaign",
      },
    },
    story: {
      eyebrow: "Our Story",
      title: "Born in Ghana,\nMade for the World",
      body: "World Genius is more than a brand. It's a community for those who dare to be different. Our pieces are designed for the bold, the creative, the nonconformists.",
      ctaLabel: "Learn More",
      ctaHref: "/about",
      image: {
        src: "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780487795/mdk3hegmfalvep7b4iuw.png",
        alt: "WORLDG3NIUS brand story",
      },
    },
    social: {
      eyebrowLinks: [
        { label: "@worldg3nius", href: "https://instagram.com/worldg3nius" },
        { label: "@worldg3nius_", href: "https://x.com/worldg3nius_" },
        { label: "@worldg3nius_", href: "https://www.tiktok.com/@worldg3nius_" },
      ],
      title: "Be A G3nius",
      images: [
        {
          src: "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780744668/tx6dmykzpucpcsjfqp7d.jpg",
          alt: "Be A G3nius editorial 1",
        },
        {
          src: "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780744675/hflkewkewezoxdftez3z.jpg",
          alt: "Be A G3nius editorial 2",
        },
        {
          src: "https://res.cloudinary.com/dcc5ggnkc/image/upload/v1780744679/ogwsbjo9nn02b7qnoon2.jpg",
          alt: "Be A G3nius editorial 3",
        },
        {
          src: "https://res.cloudinary.com/dcc5ggnkc/image/upload/f_auto,q_auto/v1780744681/uzvs6iyhsfskyawhvhup.heic",
          alt: "Be A G3nius editorial 4",
        },
      ],
    },
  },

  llms: {
    summary:
      "World Genius is a Ghanaian apparel brand founded in 2021, creating premium jerseys, graphic t-shirts, and accessories for a global community of bold creative nonconformists.",
  },

  mock: {
    seed: "fashion",
    businessId: "bus_world_g3nius",
  },
};
