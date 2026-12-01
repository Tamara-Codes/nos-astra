export const workContent = {
  en: {
    title: "Work — Nos Astra",
    description: "Client projects and digital products built by Nos Astra: Ehi Babić, Concept One, Studio KERRI, Welcome Book and the Advent Calendar.",
    kicker: "Built by Nos Astra", heading: "Work.",
    lead: "Custom applications, websites and digital products. A selection of the things we’ve built for businesses and their customers.",
    home: "Back to home", trust: "Clients and collaborators", clients: "Client projects", products: "Nos Astra products",
    clientNote: "Built around the way each business works.", productNote: "Products we designed and built under Nos Astra.",
    cta: "Have something you’d like to build?", ctaCopy: "Tell us what you have in mind. We’ll work out what it needs and how to make it happen.", contact: "Get in touch", ownership: "Designed and built by Nos Astra"
  },
  hr: {
    title: "Radovi — Nos Astra",
    description: "Projekti za klijente i digitalni proizvodi izrađeni u Nos Astri: Ehi Babić, Concept One, Studio KERRI, Welcome Book i Adventski kalendar.",
    kicker: "Izrađeno u Nos Astri", heading: "Radovi.",
    lead: "Prilagođene aplikacije, web-stranice i digitalni proizvodi. Izbor onoga što smo izradili za poduzeća i njihove kupce.",
    home: "Povratak na početnu", trust: "Klijenti i suradnici", clients: "Projekti za klijente", products: "Proizvodi Nos Astre",
    clientNote: "Prilagođeno načinu na koji pojedino poduzeće radi.", productNote: "Proizvodi koje smo osmislili i izradili u Nos Astri.",
    cta: "Imate ideju koju želite ostvariti?", ctaCopy: "Recite nam što imate na umu. Zajedno ćemo odrediti što je potrebno i kako to izraditi.", contact: "Javite nam se", ownership: "Osmislila i izradila Nos Astra"
  }
};

export const projects = [
  {
    id: "ehi-babic", name: "Ehi Babić", kind: "client", image: "ehi-work-diary.png", mobile: true,
    en: {type: "Custom web application", title: "A construction diary that goes to work on site.", description: "A mobile-first application for daily site updates, photos and practical follow-ups. Workers choose a site, record what happened and flag missing materials, extra work or delays in one place.", features: ["Daily site records", "Photo uploads", "Follow-ups"], alt: "Ehi Babić construction diary showing site selection, photo uploads and daily updates"},
    hr: {type: "Prilagođena web-aplikacija", title: "Dnevnik radova koji ide s ekipom na gradilište.", description: "Aplikacija za dnevne zapise s gradilišta, fotografije i praćenje otvorenih pitanja, prilagođena mobitelu. Radnici odabiru gradilište, bilježe što je napravljeno i označavaju manjak materijala, dodatne radove ili zastoje na jednom mjestu.", features: ["Dnevni zapisi", "Fotografije", "Praćenje radova"], alt: "Dnevnik radova Ehi Babić s odabirom gradilišta, fotografijama i dnevnim zapisima"}
  },
  {
    id: "concept-one", name: "Concept One", kind: "client", image: "concept-one-hero.jpg",
    en: {type: "Website and custom offer system", title: "A clearer way to present a broad offer.", description: "A website for a business with a wide range of building products and services, paired with a custom offer system. Clear product categories and consistent presentation help turn a complex offer into an easier sales conversation.", features: ["Website", "Custom offers", "Sales presentations"], alt: "Concept One website presenting its building products and services"},
    hr: {type: "Web-stranica i sustav za ponude", title: "Jasniji način predstavljanja široke ponude.", description: "Web-stranica za poduzeće sa širokom ponudom građevinskih proizvoda i usluga, uz prilagođeni sustav za izradu ponuda. Jasne kategorije i ujednačena prezentacija olakšavaju predstavljanje složene ponude kupcima.", features: ["Web-stranica", "Prilagođene ponude", "Prodajne prezentacije"], alt: "Web-stranica Concept One s prikazom građevinskih proizvoda i usluga"}
  },
  {
    id: "kerri", name: "Studio KERRI Design", kind: "client", image: "kerri-hero.jpg",
    en: {type: "Visual catalogue website", title: "The showroom experience starts online.", description: "A visual catalogue for a tile, bathroom and interior showroom. Product categories, collections and represented brands give visitors a clear way to explore the range before visiting in person.", features: ["Product catalogue", "Brand showcase", "Responsive design"], alt: "Studio KERRI Design website showcasing tiles, bathrooms and interiors"},
    hr: {type: "Web-stranica s vizualnim katalogom", title: "Doživljaj salona počinje na internetu.", description: "Vizualni katalog za salon keramike, kupaonske opreme i interijera. Kategorije proizvoda, kolekcije i zastupljeni brendovi posjetiteljima olakšavaju istraživanje ponude prije dolaska u salon.", features: ["Katalog proizvoda", "Predstavljanje brendova", "Responzivni dizajn"], alt: "Web-stranica Studija KERRI Design s keramikom, kupaonicama i interijerima"}
  },
  {
    id: "welcome-book", name: "Welcome Book", kind: "product", image: "welcome-book-phone.png", mobile: true,
    en: {type: "Digital guest guide", title: "One QR code. Everything a guest needs.", description: "A multilingual guide for holiday rentals, shaped around each property. Guests scan a QR code to find Wi-Fi details, house rules, local recommendations and useful contacts, with direct access to calls, WhatsApp and Maps.", features: ["QR access", "Multiple languages", "Property information"], alt: "Welcome Book on a phone with Wi-Fi, house rules, apartments and local recommendations"},
    hr: {type: "Digitalni vodič za goste", title: "Jedan QR kod. Sve što gostu treba.", description: "Višejezični vodič za turistički smještaj, prilagođen svakom objektu. Gosti skeniranjem QR koda pronalaze Wi-Fi podatke, kućni red, lokalne preporuke i korisne kontakte, uz izravan pristup pozivima, WhatsAppu i kartama.", features: ["Pristup QR kodom", "Više jezika", "Podaci o smještaju"], alt: "Welcome Book na mobitelu s Wi-Fi podacima, kućnim redom, apartmanima i preporukama"}
  },
  {
    id: "advent-calendar", name: "Advent Calendar", hrName: "Adventski kalendar", kind: "product", image: "advent-calendar.jpg",
    en: {type: "E-commerce campaign tool", title: "A new reason to visit the webshop each day.", description: "A branded online Advent calendar with a new offer behind each day’s door from 1 to 24 December. Built for webshops, with daily promotions and discount codes that apply in the cart.", features: ["Branded calendar", "Daily offers", "Cart discounts"], alt: "Online Advent calendar with 24 gift doors and daily webshop offers"},
    hr: {type: "Alat za webshop kampanje", title: "Novi razlog za posjet webshopu svaki dan.", description: "Brendirani online adventski kalendar s novom ponudom iza svakih vrata od 1. do 24. prosinca. Izrađen za webshopove, uz dnevne promocije i kodove za popust koji se primjenjuju u košarici.", features: ["Brendirani kalendar", "Dnevne ponude", "Popusti u košarici"], alt: "Online adventski kalendar s 24 poklona i dnevnim ponudama webshopa"}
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
  const c=workContent[language];
  const home=language==='hr'?'/hr':'/';
  const escape=value=>value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
  return `<noscript><main class="work-page"><section class="work-hero"><div class="shell"><a class="work-back" href="${home}">${c.home}</a><p class="kicker">${c.kicker}</p><h1>${c.heading}</h1><p class="work-lead">${c.lead}</p></div></section><div class="shell">${['client','product'].map(kind=>`<section class="work-section"><h2>${kind==='client'?c.clients:c.products}</h2><div class="portfolio-grid">${projects.filter(p=>p.kind===kind).map(p=>{const t=p[language];return `<article class="portfolio-card"><div class="portfolio-image${p.mobile?' is-mobile':''}"><img src="/work/${p.image}" alt="${escape(t.alt)}" loading="lazy"></div><div class="portfolio-copy"><p class="kicker">${t.type}</p><h3>${escape(language==='hr'?(p.hrName||p.name):p.name)}</h3><p>${escape(t.description)}</p></div></article>`;}).join('')}</div></section>`).join('')}<section class="work-contact"><h2>${c.cta}</h2><p>${c.ctaCopy}</p><a class="button" href="mailto:hello@nosastra.co">hello@nosastra.co</a></section></div></main></noscript>`;
}
