export const workContent = {
  en: {
    title: "Work — Nos Astra",
    description: "Client projects and digital products built by Nos Astra: Ehi Babić, Concept One, Studio KERRI, Welcome Book and the Advent Calendar.",
    kicker: "Selected work", heading: "Work that made it", accent: "into the world.",
    lead: "Client projects and products designed, built and put to work through Nos Astra.",
    clients: "Client work", products: "Products",
    clientNote: "",
    productNote: "",
    cta: "Have something you’d like to build?", contact: "Get in touch", ownership: "Designed and built by Nos Astra",
    actions: {case: "View case study", website: "Visit website", demo: "Try the demo", product: "Explore project"}
  },
  hr: {
    title: "Radovi — Nos Astra",
    description: "Projekti za klijente i digitalni proizvodi izrađeni u Nos Astri: Ehi Babić, Concept One, Studio KERRI, Welcome Book i Adventski kalendar.",
    kicker: "Odabrani radovi", heading: "Ideje koje su", accent: "postale stvarnost.",
    lead: "Projekti za klijente i proizvodi osmišljeni, izrađeni i pokrenuti u Nos Astri.",
    clients: "Projekti za klijente", products: "Proizvodi",
    clientNote: "",
    productNote: "",
    cta: "Imate ideju koju želite ostvariti?", contact: "Javite nam se", ownership: "Osmislila i izradila Nos Astra",
    actions: {case: "Pogledajte projekt", website: "Posjetite stranicu", demo: "Isprobajte demo", product: "Više o projektu"}
  }
};

export const projects = [
  {
    id: "ehi-babic", name: "Ehi Babić", kind: "client", image: "ehi-work-diary.png", theme: "paper", portrait: true,
    links: [{url: "https://www.tamara.rocks/ehi-babic.html", type: "case"}],
    en: {type: "Ehi Babić · Client project", title: "Construction site diary", description: "A private web application that makes daily progress, photos and follow-ups easier to capture.", alt: "Ehi Babić construction diary on mobile"},
    hr: {type: "Ehi Babić · Projekt za klijenta", title: "Dnevnik radova", description: "Privatna web-aplikacija za jednostavnije bilježenje dnevnih radova, fotografija i otvorenih pitanja s gradilišta.", alt: "Dnevnik radova Ehi Babić na mobitelu"}
  },
  {
    id: "concept-one", name: "Concept One", kind: "client", image: "concept-one-hero.jpg", theme: "lavender",
    links: [{url: "https://www.tamara.rocks/concept-one.html", type: "case"}],
    en: {type: "Concept One · Client project", title: "Website & custom web application", description: "A website and offer system that makes a broad construction service easier to understand and sell.", alt: "Concept One website"},
    hr: {type: "Concept One · Projekt za klijenta", title: "Web stranica i aplikacija po mjeri", description: "Web stranica i sustav za ponude koji olakšavaju predstavljanje i prodaju široke ponude građevinskih proizvoda i usluga.", alt: "Web stranica Concept One"}
  },
  {
    id: "kerri", name: "Studio KERRI Design", kind: "client", image: "kerri-hero.jpg", theme: "pink",
    links: [{url: "https://www.tamara.rocks/kerri.html", type: "case"}, {url: "https://www.kerri.hr/", type: "website"}],
    en: {type: "Client project", title: "Studio KERRI Design", description: "A visual catalogue website for a long-established tile, bathroom and interior showroom.", alt: "Studio KERRI Design website"},
    hr: {type: "Projekt za klijenta", title: "Studio KERRI Design", description: "Web stranica s vizualnim katalogom za etablirani salon keramike, kupaonske opreme i interijera.", alt: "Web stranica Studija KERRI Design"}
  },
  {
    id: "welcome-book", name: "Welcome Book", kind: "product", image: "welcome-book-phone.png", theme: "pink", contain: true,
    links: [{url: "https://welcomebook.eu/", type: "website"}, {url: "https://www.tamara.rocks/welcome-book.html", type: "product"}],
    en: {type: "Product", title: "Welcome Book", description: "A digital guest guide that gives holiday-rental guests the essentials from one QR code.", alt: "Welcome Book guest guide on a phone"},
    hr: {type: "Proizvod", title: "Welcome Book", description: "Digitalni vodič koji gostima turističkog smještaja daje sve osnovne informacije putem jednog QR koda.", alt: "Welcome Book vodič za goste na mobitelu"}
  },
  {
    id: "advent-calendar", name: "Advent Calendar", hrName: "Adventski kalendar", kind: "product", image: "advent-calendar.jpg", theme: "peach",
    links: [{url: "https://demo.nosastra.co/vosak-i-miris/kalendar?dan=6", type: "demo"}, {url: "https://www.tamara.rocks/advent-calendar.html", type: "product"}],
    en: {type: "Christmas marketing campaign", title: "Advent calendar", description: "A branded online advent calendar for webshops: a new door and offer every day from 1 to 24 December, with discount codes that apply themselves in the cart.", alt: "Online advent calendar with 24 gift doors"},
    hr: {type: "Božićna marketinška kampanja", title: "Adventski kalendar", description: "Brendirani online adventski kalendar za webshopove: nova vrata i ponuda svaki dan od 1. do 24. prosinca, uz kodove za popust koji se automatski primjenjuju u košarici.", alt: "Online adventski kalendar s 24 poklona"}
  }
];

export const collaborators = [
  {name:"Ehi Babić",image:"ehi-logo.png",showName:true},
  {name:"Concept One",image:"concept-one-logo.png"},
  {name:"Studio KERRI",image:"kerri-logo.png"},
  {name:"Forge",image:"forge-logo.png"},
  {name:"Gušt Beauty Boutique",image:"gust-logo.png"},
  {name:"Apartmani Hošnjak"}
];

export function workFallback(language) {
  const c = workContent[language];
  const home = language === "hr" ? "/hr" : "/";
  const escape = value => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
  return `<noscript><main class="work-page"><div class="work-hero"><p class="kicker">${c.kicker}</p><h1>${c.heading} <em>${c.accent}</em></h1><p class="work-lead">${c.lead}</p></div>${["client", "product"].map(kind => `<section class="work-section"><div class="work-section-heading"><h2>${kind === "client" ? c.clients : c.products}</h2>${(kind === "client" ? c.clientNote : c.productNote) ? `<p>${kind === "client" ? c.clientNote : c.productNote}</p>` : ""}</div><div class="portfolio-grid">${projects.filter(p => p.kind === kind).map(p => {const t = p[language]; return `<article class="portfolio-card portfolio-${p.theme}"><div class="portfolio-copy"><p class="portfolio-label">${t.type}</p><h3>${escape(t.title)}</h3><p class="portfolio-description">${escape(t.description)}</p><div class="portfolio-links">${p.links.map(link => ["case", "product"].includes(link.type) ? `<a href="${language === "hr" ? "/hr" : ""}/work/${p.id}">${c.actions[link.type]} →</a>` : `<a href="${escape(link.url)}" target="_blank" rel="noopener noreferrer">${c.actions[link.type]} ↗</a>`).join("")}</div></div><a class="portfolio-image${p.contain ? " is-phone" : ""}" href="${language === "hr" ? "/hr" : ""}/work/${p.id}"><img src="/work/${p.image}" alt="${escape(t.alt)}" loading="lazy"></a></article>`;}).join("")}</div></section>`).join("")}<div class="work-contact"><p>${c.ownership}</p><a href="${home}#contact">${c.cta} <span>${c.contact} ↗</span></a></div></main></noscript>`;
}
