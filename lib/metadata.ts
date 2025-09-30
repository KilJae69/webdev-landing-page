// lib/metadata.ts
import type { Metadata } from "next";
import { createTranslator } from "next-intl";
import rs from "@/messages/rs.json"; // <- your messages (ensure keys below exist)

const t = createTranslator({
  locale: "rs",
  messages: rs,
  namespace: "Meta" // Meta.* keys in messages
});

// Reuse across pages
export const siteOrigin =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

export const baseOpenGraph = {
  type: "website",
  siteName: "Avelon",
  locale: "sr_RS"
} as const;

export function metaHome(): Metadata {
  return {
    title: t("home.title"),
    description: t("home.description"),
    alternates: { canonical: "/" },
    openGraph: {
      ...baseOpenGraph,
      url: "/",
      title: t("home.ogTitle"),
      description: t("home.ogDescription")
    }
  };
}

export function metaContact(): Metadata {
  return {
    title: t("contact.title"),
    description: t("contact.description"),
    alternates: { canonical: "/kontakt" },
    openGraph: {
      ...baseOpenGraph,
      url: "/kontakt",
      title: t("contact.ogTitle"),
      description: t("contact.ogDescription")
    }
  };
}

export function metaThankYou(): Metadata {
  return {
    title: t("thankYou.title"),
    description: t("thankYou.description"),
    robots: { index: false }, // usually noindex
    alternates: { canonical: "/thank-you" },
    openGraph: {
      ...baseOpenGraph,
      url: "/thank-you",
      title: t("thankYou.ogTitle"),
      description: t("thankYou.ogDescription")
    }
  };
}

export function metaPrivacy(): Metadata {
  return {
    title: t("privacy.title"),
    description: t("privacy.description"),
    alternates: { canonical: "/politika-privatnosti" },
    openGraph: {
      ...baseOpenGraph,
      url: "/politika-privatnosti",
      title: t("privacy.ogTitle"),
      description: t("privacy.ogDescription")
    }
  };
}

export function metaTerms(): Metadata {
  return {
    title: t("terms.title"),
    description: t("terms.description"),
    alternates: { canonical: "/opsti-uslovi-poslovanja" },
    openGraph: {
      ...baseOpenGraph,
      url: "/opsti-uslovi-poslovanja",
      title: t("terms.ogTitle"),
      description: t("terms.ogDescription")
    }
  };
}

export function metaImpressum(): Metadata {
  return {
    title: t("impressum.title"),
    description: t("impressum.description"),
    alternates: { canonical: "/impressum" },
    openGraph: {
      ...baseOpenGraph,
      url: "/impressum",
      title: t("impressum.ogTitle"),
      description: t("impressum.ogDescription")
    }
  };
}
