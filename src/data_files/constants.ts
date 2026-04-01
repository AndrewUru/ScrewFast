import ogImageSrc from "@images/social.png";

export const SITE = {
  title: "Escayolas Ferrer",
  tagline: "Especialistas en pladur, escayola y sistemas SATE",
  description:
    "Escayolas Ferrer es una empresa de pladur especializada en instalación de placas de yeso laminado, techos continuos y desmontables, tabiquería seca, trasdosados, aislamiento térmico y acústico, sistemas SATE y reformas interiores.",
  description_short:
    "Empresa de pladur, escayola y aislamiento térmico/acústico para viviendas, oficinas y locales comerciales.",
  url: "https://escayolasferrer.es",
  author: "Escayolas Ferrer",
};

export const SEO = {
  title: "Escayolas Ferrer | Empresa de pladur, yeso laminado y sistemas SATE",
  description:
    "Instalación de pladur, placas de yeso laminado, techos de pladur, tabiquería seca, trasdosados, aislamiento térmico exterior y sistemas SATE. Solicita presupuesto sin compromiso en Escayolas Ferrer.",
  structuredData: {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE.title,
    url: SITE.url,
    description: SITE.description,
    image: `${SITE.url}/social.png`,
    areaServed: "Valencia",
    telephone: "+34 960 000 000",
    email: "info@escayolasferrer.es",
  },
};

export const OG = {
  locale: "es_ES",
  type: "website",
  url: SITE.url,
  title: "Escayolas Ferrer | Instalación de pladur y aislamiento SATE",
  description:
    "Empresa de pladur y escayola para reformas interiores, techos de yeso laminado, tabiquería seca y aislamiento térmico exterior con sistema SATE.",
  image: ogImageSrc,
};
