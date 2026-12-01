// Case-study copy for each project, shown on /work/<id> and /hr/work/<id>.
// Section shape: {label, heading, text?, steps?, bullets?}

export const detailContent = {
  en: {
    back: "All work", tech: "Technical foundation", next: "Have something you’d like to build?", contact: "Get in touch",
    projects: {
      "ehi-babic": {
        tagline: "A private work diary for site updates, photos, material needs and delays.",
        sections: [
          {label: "The problem", heading: "Important site updates were easy to lose.", text: "Daily work, photos, missing materials and delays needed one consistent record that was quick enough to use on site."},
          {label: "What we built", heading: "A mobile-first work log.", text: "Workers pick a site, add a daily update with photos, and flag follow-ups such as shortages, extra work or delays."},
          {label: "How it works", heading: "One simple flow, designed for the working day.", steps: ["Choose the site", "Add photos and an update", "Flag follow-ups", "Review the record"]},
          {label: "Our role", heading: "From workflow to working app.", text: "We turned the daily workflow into a simple interface and built the app around the people who use it."},
          {label: "Privacy", heading: "A private client system.", text: "The live app holds client data, so this page shows the concept and workflow, not real entries or site information."}
        ],
        tech: ["Next.js", "TypeScript", "Postgres", "Drizzle ORM", "NextAuth", "Image uploads"]
      },
      "concept-one": {
        tagline: "A website and offer system that turns a broad construction offering into a clear sales story.",
        sections: [
          {label: "The problem", heading: "One business, many services.", text: "The client needed a clearer way to present many building products and services, and to guide customers to the right conversation."},
          {label: "What we built", heading: "A website plus a sales toolkit.", text: "A focused marketing site with clear service paths, and a custom offer presentation system for sales conversations."},
          {label: "The website", heading: "A stronger first impression.", text: "Each product category has room to explain its value while the brand stays coherent."},
          {label: "Our role", heading: "Strategy, design and build.", text: "We shaped the structure and visual direction, built the site and designed the offer materials."},
          {label: "The offer system", heading: "Offers written, saved and edited in one place.", text: "Alongside the website we built Concept One a private offer system their team uses every day to turn a conversation into a polished, branded offer.", bullets: ["Write an offer right in the browser: offer number, date, validity and the client and project details", "Line items with a product photo, dimensions, quantity, unit price and discount, plus surcharges. Paste a table straight from Excel", "Discount, VAT and totals calculated automatically", "Payment and delivery terms, and editable sections for notes, warranty, certificates and installation", "Technical presentations of the products attached to the offer", "Every offer is saved: open, edit, duplicate or delete it from the list of saved offers", "Print or save as a PDF in a branded A4 layout with a cover, company introduction and reference projects", "Sign-in for authorised team members only"]}
        ],
        tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Postgres (Neon)", "Drizzle ORM", "Neon Auth", "S3 image storage"]
      },
      "kerri": {
        tagline: "A visual catalogue website for a long-established tile, bathroom and interior showroom in Matulji.",
        sections: [
          {label: "The problem", heading: "A rich showroom needed a clearer online home.", text: "The showroom represents dozens of brands across tiles, sanitaryware, furniture, baths and shower cabins. Visitors needed a direct way to browse that range before visiting."},
          {label: "What we built", heading: "A visual catalogue, not a brochure.", text: "A website that leads with products, makes categories easy to explore and gives each brand room to breathe."},
          {label: "How it works", heading: "From category to conversation.", steps: ["Choose a product category", "Explore the collection", "Discover brands", "Get in touch with the showroom"]},
          {label: "Our role", heading: "Structure, visual direction and build.", text: "We designed the information architecture and browsing experience, and built the responsive site."},
          {label: "What it changes", heading: "A showroom experience that starts before the visit.", bullets: ["A clear path through a large product range", "More space for premium imagery and brands", "A stronger first impression"]}
        ],
        tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Image optimisation"]
      },
      "welcome-book": {
        tagline: "A digital guest guide for holiday rentals. One QR code gives guests the essentials in their own language.",
        sections: [
          {label: "The idea", heading: "Guests ask the same questions.", text: "Wi-Fi, check-out, beaches, restaurants, house rules, ferry times: hosts shouldn’t have to answer them again and again."},
          {label: "The product", heading: "Scan once. Find what you need.", text: "A QR code opens a mobile-first guide with apartment information, local details and direct links to calls, WhatsApp and Maps."},
          {label: "How it works", heading: "Fewer repeat questions for the host.", steps: ["Guest scans the QR code", "Chooses a language", "Finds the answer", "Host gets fewer repeat questions"]},
          {label: "Who it’s for", heading: "Made for hosts, not more admin.", text: "Each guide is built for one property and is easy to update as seasons, recommendations or house rules change."},
          {label: "What we built", heading: "A reusable guest experience.", bullets: ["QR-led guest experience", "Guide in six languages", "Reusable setup for new apartments", "Mobile-first information design"]}
        ],
        tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Static hosting", "i18n"]
      },
      "advent-calendar": {
        tagline: "A branded online advent calendar for webshops that brings customers back every day from 1 to 24 December.",
        sections: [
          {label: "The idea", heading: "Christmas is when people buy.", text: "Instead of one big sale, the calendar gives 24 small reasons to visit: discounts, gifts with orders, free delivery, tips or quizzes. It is aimed at a shop’s existing followers, subscribers and customers."},
          {label: "The campaign", heading: "A new door every day.", text: "The calendar sits on the shop’s own site in its colours and logo. One door opens each day, a countdown shows the next, and each offer is valid only on its day."},
          {label: "How it works", heading: "From door to cart.", steps: ["Customer opens the calendar", "Opens today’s door", "Gets the code or gift", "Code applies in the cart", "Shop sees what worked"]},
          {label: "Who it’s for", heading: "Small shops with an audience.", text: "No ad budget needed. It helps shops with followers and loyal customers bring them back in the peak buying season."},
          {label: "What we built", heading: "Everything a campaign needs.", bullets: ["24 doors: offers, gifts, free delivery, tips and quizzes", "Doors released by the server, so a phone clock can’t open them early", "One line of code to add it to any shop site", "Optional newsletter sign-up with a consent box", "A results report: doors opened, codes copied, new subscribers", "Optional reels and stories to announce each stage"]},
          {label: "Privacy by design", heading: "No accounts, no tracking of people.", text: "Visitors need no account. Only anonymous counts per door per day are stored, on EU servers."}
        ],
        tech: ["Next.js", "TypeScript", "PostgreSQL", "Neon (EU)", "Vercel", "Embeddable script"]
      }
    }
  },
  hr: {
    back: "Svi radovi", tech: "Tehnička osnova", next: "Imate ideju koju želite ostvariti?", contact: "Javite nam se",
    projects: {
      "ehi-babic": {
        tagline: "Privatni dnevnik radova za zapise s gradilišta, fotografije, potrebe za materijalom i kašnjenja.",
        sections: [
          {label: "Problem", heading: "Važne informacije s gradilišta lako su se gubile.", text: "Dnevni radovi, fotografije, nedostajući materijal i kašnjenja trebali su jedan jedinstven zapis, dovoljno brz za korištenje na terenu."},
          {label: "Što smo izradili", heading: "Dnevnik radova za mobitel.", text: "Radnici odaberu gradilište, dodaju dnevni zapis s fotografijama i označe otvorena pitanja poput nestašice materijala, dodatnih radova ili kašnjenja."},
          {label: "Kako radi", heading: "Jedan jednostavan tok, prilagođen radnom danu.", steps: ["Odaberite gradilište", "Dodajte fotografije i zapis", "Označite otvorena pitanja", "Pregledajte zapis"]},
          {label: "Naša uloga", heading: "Od procesa do aplikacije koja radi.", text: "Dnevni tijek rada pretvorili smo u jednostavno sučelje i izradili aplikaciju oko ljudi koji je koriste."},
          {label: "Privatnost", heading: "Privatni sustav klijenta.", text: "Aplikacija u radu sadrži podatke klijenta, pa ova stranica prikazuje koncept i tijek rada, a ne stvarne unose ni podatke s gradilišta."}
        ],
        tech: ["Next.js", "TypeScript", "Postgres", "Drizzle ORM", "NextAuth", "Učitavanje slika"]
      },
      "concept-one": {
        tagline: "Web stranica i sustav za ponude koji široku građevinsku ponudu pretvaraju u jasnu prodajnu priču.",
        sections: [
          {label: "Problem", heading: "Jedna tvrtka, mnogo usluga.", text: "Klijentu je trebao jasniji način predstavljanja brojnih građevinskih proizvoda i usluga te usmjeravanja kupaca u pravi razgovor."},
          {label: "Što smo izradili", heading: "Web stranica i prodajni alat.", text: "Fokusirana web stranica s jasnim putevima do usluga i sustav za izradu ponuda za prodajne razgovore."},
          {label: "Web stranica", heading: "Jači prvi dojam.", text: "Svaka kategorija proizvoda ima prostora objasniti svoju vrijednost, a brend ostaje dosljedan."},
          {label: "Naša uloga", heading: "Strategija, dizajn i izrada.", text: "Oblikovali smo strukturu i vizualni smjer, izradili stranicu i dizajnirali materijale za ponude."},
          {label: "Sustav za ponude", heading: "Ponude koje se pišu, spremaju i uređuju na jednom mjestu.", text: "Uz web stranicu izradili smo Concept Oneu privatni sustav za ponude koji njihov tim svakodnevno koristi da razgovor pretvori u dotjeranu, brendiranu ponudu.", bullets: ["Izrada ponude izravno u pregledniku: broj ponude, datum, rok valjanosti te podaci o naručitelju i objektu", "Stavke s fotografijom proizvoda, dimenzijama, količinom, jediničnom cijenom i popustom, uz nadoplate. Tablicu je moguće zalijepiti izravno iz Excela", "Automatski izračun popusta, PDV-a i ukupnog iznosa", "Uvjeti plaćanja i isporuke te uređivi odjeljci za napomene, jamstvo, ateste i ugradnju", "Tehničke prezentacije proizvoda priložene uz ponudu", "Svaka ponuda se sprema: iz popisa spremljenih ponuda moguće ju je otvoriti, urediti, duplicirati ili obrisati", "Ispis ili spremanje u PDF u brendiranom A4 izgledu, s naslovnicom, predstavljanjem tvrtke i referentnim projektima", "Prijava samo za ovlaštene članove tima"]}
        ],
        tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Postgres (Neon)", "Drizzle ORM", "Neon Auth", "S3 pohrana slika"]
      },
      "kerri": {
        tagline: "Web stranica s vizualnim katalogom za etablirani salon keramike, kupaonske opreme i interijera u Matuljima.",
        sections: [
          {label: "Problem", heading: "Bogat salon trebao je jasniji dom na internetu.", text: "Salon zastupa desetke brendova: keramiku, sanitarije, namještaj, kade i tuš-kabine. Posjetitelji su trebali izravan način da pregledaju ponudu prije dolaska."},
          {label: "Što smo izradili", heading: "Vizualni katalog, a ne brošura.", text: "Web stranica koja naglasak stavlja na proizvode, olakšava istraživanje kategorija i svakom brendu daje prostora."},
          {label: "Kako radi", heading: "Od kategorije do razgovora.", steps: ["Odaberite kategoriju proizvoda", "Istražite kolekciju", "Upoznajte brendove", "Javite se salonu"]},
          {label: "Naša uloga", heading: "Struktura, vizualni smjer i izrada.", text: "Oblikovali smo informacijsku arhitekturu i doživljaj pregledavanja te izradili responzivnu stranicu."},
          {label: "Što se mijenja", heading: "Doživljaj salona koji počinje prije posjeta.", bullets: ["Jasan put kroz veliku ponudu proizvoda", "Više prostora za kvalitetne fotografije i brendove", "Jači prvi dojam"]}
        ],
        tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Optimizacija slika"]
      },
      "welcome-book": {
        tagline: "Digitalni vodič za goste turističkog smještaja. Jedan QR kod daje gostima sve bitno na njihovom jeziku.",
        sections: [
          {label: "Ideja", heading: "Gosti postavljaju ista pitanja.", text: "Wi-Fi, odjava, plaže, restorani, kućni red, polasci trajekta: domaćini ne bi trebali odgovarati na to iznova i iznova."},
          {label: "Proizvod", heading: "Skenirajte jednom. Pronađite što trebate.", text: "QR kod otvara vodič prilagođen mobitelu s informacijama o apartmanu, lokalnim preporukama i izravnim vezama za poziv, WhatsApp i karte."},
          {label: "Kako radi", heading: "Manje ponovljenih pitanja za domaćina.", steps: ["Gost skenira QR kod", "Odabere jezik", "Pronađe odgovor", "Domaćin dobiva manje ponovljenih pitanja"]},
          {label: "Za koga je", heading: "Izrađeno za domaćine, bez dodatne administracije.", text: "Svaki je vodič izrađen za jedan objekt i lako se ažurira kad se promijene sezona, preporuke ili kućni red."},
          {label: "Što smo izradili", heading: "Vodič za goste koji se može ponovno koristiti.", bullets: ["Doživljaj za goste pokrenut QR kodom", "Vodič na šest jezika", "Predložak za brzo postavljanje novih apartmana", "Informacije dizajnirane prvenstveno za mobitel"]}
        ],
        tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Statički hosting", "i18n"]
      },
      "advent-calendar": {
        tagline: "Brendirani online adventski kalendar za webshopove koji kupce vraća svaki dan od 1. do 24. prosinca.",
        sections: [
          {label: "Ideja", heading: "Božić je vrijeme kada ljudi kupuju.", text: "Umjesto jedne velike akcije, kalendar daje 24 male razloga za posjet: popuste, poklone uz narudžbu, besplatnu dostavu, savjete ili kvizove. Namijenjen je postojećim pratiteljima, pretplatnicima i kupcima webshopa."},
          {label: "Kampanja", heading: "Nova vrata svaki dan.", text: "Kalendar je na stranici webshopa, u njegovim bojama i s njegovim logotipom. Svaki dan se otvaraju jedna vrata, odbrojavanje pokazuje sljedeća, a svaka ponuda vrijedi samo taj dan."},
          {label: "Kako radi", heading: "Od vrata do košarice.", steps: ["Kupac otvori kalendar", "Otvori današnja vrata", "Dobije kod ili poklon", "Kod se primjenjuje u košarici", "Webshop vidi što je djelovalo"]},
          {label: "Za koga je", heading: "Mali webshopovi s publikom.", text: "Nije potreban oglasni proračun. Pomaže webshopovima s pratiteljima i vjernim kupcima da ih vrate u razdoblju najjače kupnje."},
          {label: "Što smo izradili", heading: "Sve što kampanja treba.", bullets: ["24 vrata: ponude, pokloni, besplatna dostava, savjeti i kvizovi", "Vrata otvara poslužitelj, pa ih sat na mobitelu ne može otvoriti ranije", "Jedan redak koda za dodavanje na bilo koji webshop", "Neobavezna prijava na newsletter s okvirom za privolu", "Izvješće: otvorena vrata, kopirani kodovi, novi pretplatnici", "Neobavezni reelovi i storyji za najavu svake faze"]},
          {label: "Privatnost u dizajnu", heading: "Bez računa i bez praćenja ljudi.", text: "Posjetitelji ne trebaju račun. Pohranjuju se samo anonimni brojači po vratima i danu, na poslužiteljima u EU."}
        ],
        tech: ["Next.js", "TypeScript", "PostgreSQL", "Neon (EU)", "Vercel", "Ugradiva skripta"]
      }
    }
  }
};
