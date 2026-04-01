const navBarLinks = [
  { name: "Inicio", url: "/" },
  { name: "Servicios", url: "/#servicios" },
  { name: "Proyectos", url: "/#proyectos" },
  { name: "SATE", url: "/#sate" },
  { name: "Contacto", url: "/#contacto" },
];

const footerLinks = [
  {
    section: "Empresa",
    links: [
      { name: "Sobre nosotros", url: "/#nosotros" },
      { name: "Ventajas", url: "/#ventajas" },
      { name: "Testimonios", url: "/#testimonios" },
    ],
  },
  {
    section: "Servicios",
    links: [
      { name: "Instalación de pladur", url: "/#servicios" },
      { name: "Techos de pladur", url: "/#servicios" },
      { name: "Sistemas SATE", url: "/#sate" },
      { name: "Reformas interiores", url: "/#servicios" },
    ],
  },
];

const socialLinks = {
  facebook: "https://www.facebook.com/",
  x: "https://twitter.com/",
  github: "https://www.instagram.com/",
  google: "https://www.linkedin.com/",
  slack: "https://wa.me/34600000000",
};

export default {
  navBarLinks,
  footerLinks,
  socialLinks,
};
