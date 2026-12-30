// Homepage copy in both languages. Shared by the React page (src/main.jsx) and by the
// build, which renders the no-JavaScript fallback and Croatian share metadata from it.
export const content = {
  en: {
    nav: { how: "How it works", offers: "Offers", about: "About", contact: "Contact", menu: "Menu", label: "Main navigation" },
    languageLabel: "Read this site in Croatian",
    title: "Nos Astra: Autonomous AI Agents for Small Businesses",
    description: "Guided implementation and live workshops that help small businesses set up always-on AI agents with schedules, event triggers and human approval.",
    shareAlt: "Nos Astra: autonomous AI agents for small businesses",
    tagline: "Autonomous AI agents",
    hero: {
      kicker: "Autonomous AI agents for small businesses",
      title: "AI that starts work without being asked.",
      copy: "A chatbot waits for your question. An agent runs on a schedule or reacts to an event, does the steps you have approved and asks you before anything important. We help you set one up in your own business.",
      primary: "Plan a private implementation",
      secondary: "See the workshops",
      imageAlt: "Abstract olive and graphite star sculpture"
    },
    difference: {
      title: "A chatbot answers. An agent gets on with it.",
      columns: ["Chatbot", "Autonomous agent"],
      rows: [
        ["Starts when", "You type a prompt", "A time arrives or something happens"],
        ["Does", "Replies in a chat window", "Carries out steps across your tools"],
        ["You", "Copy the answer and do the rest", "Review and approve where it matters"]
      ]
    },
    useCases: {
      title: "Work an agent can take on.",
      note: "Examples of what can be built. Each one depends on your tools, data and rules.",
      pick: "Choose a workflow",
      items: [
        { audience: "Recruitment companies", title: "Recruitment support", steps: [
          ["An application arrives", "Checks that it is complete and asks the candidate for anything missing"],
          ["Same day", "Organises the details under each role requirement, without scoring or ranking"],
          ["Your decision", "You read it and decide who moves on", 1],
          ["After your yes", "Offers interview times, books the slot and sends reminders"],
          ["Before the interview", "Prepares your brief with the CV, the requirements and open questions"],
          ["Afterwards", "Drafts the follow-up to each candidate and chases your missing feedback"]
        ] },
        { audience: "Agencies, professional services", title: "Lead research", steps: [
          ["Every weekday morning", "Looks for companies showing a signal you care about, such as hiring"],
          ["Next", "Researches each one and finds the right person to contact"],
          ["Next", "Drafts a message based on what it found"],
          ["Your decision", "You approve, edit or skip each message", 1],
          ["Over the following days", "Sends it, follows up and stops as soon as someone replies"],
          ["On a reply", "Tells you and offers times for a call"]
        ] },
        { audience: "Any small business", title: "Invoice processing", steps: [
          ["An invoice arrives", "Reads the supplier, amounts, VAT and due date"],
          ["Next", "Matches it against the order and earlier invoices, and flags duplicates"],
          ["If something is off", "Drafts a question to the supplier"],
          ["Your decision", "You approve the entry and any message", 1],
          ["After your yes", "Files it where your accountant expects it"],
          ["Before the due date", "Reminds you to pay. Payments stay with you"]
        ] },
        { audience: "Ecommerce", title: "Inventory monitoring", steps: [
          ["Stock changes", "Compares what is left with how fast it is selling"],
          ["Next", "Checks the supplier's lead time and works out when you would run out"],
          ["Next", "Drafts the order"],
          ["Your decision", "You approve or change the quantities", 1],
          ["After your yes", "Sends the order and chases the confirmation"],
          ["Until it arrives", "Watches the delivery date and warns you if it slips"]
        ] },
        { audience: "Agencies, ecommerce", title: "Campaign monitoring", steps: [
          ["Every morning", "Collects the figures from your ad and analytics accounts"],
          ["A cost or result shifts", "Looks for the cause: the ad, the audience, the landing page or the tracking"],
          ["Next", "Writes what it found and proposes a change"],
          ["Your decision", "You approve the change or leave things as they are", 1],
          ["After your yes", "Applies it and notes what was changed"],
          ["Three days later", "Reports back on what happened"]
        ] }
      ]
    },
    how: {
      title: "Three things decide what an agent does.",
      items: [
        ["Schedules", "Routines run at set times, such as a Monday report or a daily stock check."],
        ["Events", "A new email, order, form or file can start a workflow."],
        ["Approval", "You decide which actions run on their own and which wait for your yes."]
      ],
      note: "Agents can make mistakes. We start with narrow tasks, limited access and approval steps, and widen them when you are comfortable."
    },
    offers: {
      title: "Two ways to get started.",
      items: [
        {
          id: "private", interest: "Private implementation", name: "Guided private implementation",
          summary: "Personal sessions with Tamara in which you set up your own AI infrastructure.",
          points: ["Deploy and configure your setup", "Connect the tools you already use", "Create your agents and their routines", "Decide where approval is required"],
          note: "Your infrastructure and accounts stay yours. Software and AI usage fees are paid by you to the providers.",
          button: "Request a call"
        },
        {
          id: "workshops", interest: "Workshop", name: "Live small-group workshops",
          summary: "Practical training for business owners who want to build their own autonomous AI systems.",
          points: ["Live, in a small group", "Work on examples from your own business", "Learn triggers, schedules and approval steps", "Leave knowing how to continue on your own"],
          button: "Join the waitlist"
        }
      ]
    },
    about: {
      title: "You work with Tamara Martinović.",
      copy: "Tamara is the founder of Nos Astra, an AI engineer and software developer with a PhD and a research background. She sets up always-on agents, such as Hermes, connected to your email, calendar and chat.",
      cv: "CV",
      portraitAlt: "Portrait of Tamara Martinović"
    },
    contact: {
      kicker: "Contact",
      title: "Which work should stop waiting for you?",
      copy: "Describe one task that repeats and the tools it involves.",
      workshopCopy: "Leave your name and email and we will tell you when dates are set.",
      name: "Your name", email: "Email address", company: "Company", optional: "optional",
      interest: "I'm interested in",
      interests: [["Private implementation", "Private implementation"], ["Workshop", "Workshop waitlist"]],
      message: "Which task do you want automated?", placeholder: "The task, how often it happens and the tools you use.",
      send: { "Private implementation": "Request a call", "Workshop": "Join the waitlist" }, orEmail: "Or email "
    },
    privacy: "Privacy Policy"
  },
  hr: {
    nav: { how: "Kako radi", offers: "Ponuda", about: "O Tamari", contact: "Kontakt", menu: "Izbornik", label: "Glavna navigacija" },
    languageLabel: "Read this site in English",
    title: "Nos Astra: autonomni AI agenti za male tvrtke",
    description: "Vođena implementacija i radionice uživo za male tvrtke koje žele AI agente s rasporedima, okidačima i ljudskim odobrenjem.",
    shareAlt: "Nos Astra: autonomni AI agenti za male tvrtke",
    tagline: "Autonomni AI agenti",
    hero: {
      kicker: "Autonomni AI agenti za male tvrtke",
      title: "AI koji počinje raditi i kad ga ne pitate.",
      copy: "Chatbot čeka Vaše pitanje. Agent radi po rasporedu ili reagira na događaj, izvršava korake koje ste odobrili i pita Vas prije svega važnog. Pomažemo Vam postaviti ga u Vašem poslovanju.",
      primary: "Dogovorite privatnu implementaciju",
      secondary: "Pogledajte radionice",
      imageAlt: "Apstraktna zvjezdana skulptura u maslinastim i grafitnim tonovima"
    },
    difference: {
      title: "Chatbot odgovara. Agent obavlja posao.",
      columns: ["Chatbot", "Autonomni agent"],
      rows: [
        ["Kreće kada", "Upišete upit", "Dođe zadano vrijeme ili se nešto dogodi"],
        ["Što radi", "Odgovara u prozoru za razgovor", "Izvršava korake u Vašim alatima"],
        ["Vaša uloga", "Kopirate odgovor i sami radite ostalo", "Pregledavate i odobravate gdje je važno"]
      ]
    },
    useCases: {
      title: "Poslovi koje agent može preuzeti.",
      note: "Primjeri onoga što se može izraditi. Svaki ovisi o Vašim alatima, podacima i pravilima.",
      pick: "Odaberite proces",
      items: [
        { audience: "Agencije za zapošljavanje", title: "Podrška pri zapošljavanju", steps: [
          ["Stigne prijava", "Provjerava je li potpuna i od kandidata traži ono što nedostaje"],
          ["Isti dan", "Slaže podatke prema zahtjevima radnog mjesta, bez bodovanja i rangiranja"],
          ["Vaša odluka", "Čitate i odlučujete tko ide dalje", 1],
          ["Nakon Vaše potvrde", "Nudi termine za razgovor, rezervira termin i šalje podsjetnike"],
          ["Prije razgovora", "Priprema Vam sažetak sa životopisom, zahtjevima i otvorenim pitanjima"],
          ["Nakon razgovora", "Priprema poruke kandidatima i podsjeća Vas na dojmove koji nedostaju"]
        ] },
        { audience: "Agencije, profesionalne usluge", title: "Istraživanje potencijalnih klijenata", steps: [
          ["Svako radno jutro", "Traži tvrtke koje pokazuju signal koji Vam je važan, primjerice zapošljavanje"],
          ["Zatim", "Istražuje svaku i pronalazi pravu osobu za kontakt"],
          ["Zatim", "Priprema poruku na temelju onoga što je pronašao"],
          ["Vaša odluka", "Svaku poruku odobravate, uređujete ili preskačete", 1],
          ["Sljedećih dana", "Šalje poruku, šalje podsjetnik i staje čim netko odgovori"],
          ["Kad stigne odgovor", "Javlja Vam i predlaže termine za poziv"]
        ] },
        { audience: "Svaka mala tvrtka", title: "Obrada računa", steps: [
          ["Stigne račun", "Očitava dobavljača, iznose, PDV i rok plaćanja"],
          ["Zatim", "Uspoređuje ga s narudžbom i ranijim računima te upozorava na duplikate"],
          ["Ako nešto ne odgovara", "Priprema upit dobavljaču"],
          ["Vaša odluka", "Odobravate unos i svaku poruku", 1],
          ["Nakon Vaše potvrde", "Sprema račun tamo gdje ga Vaš računovođa očekuje"],
          ["Prije roka", "Podsjeća Vas na plaćanje. Plaćanja ostaju kod Vas"]
        ] },
        { audience: "Web trgovine", title: "Praćenje zaliha", steps: [
          ["Zaliha se promijeni", "Uspoređuje preostalu količinu s brzinom prodaje"],
          ["Zatim", "Provjerava rok isporuke dobavljača i računa kada biste ostali bez robe"],
          ["Zatim", "Priprema narudžbu"],
          ["Vaša odluka", "Odobravate ili mijenjate količine", 1],
          ["Nakon Vaše potvrde", "Šalje narudžbu i traži potvrdu dobavljača"],
          ["Do isporuke", "Prati datum isporuke i upozorava Vas ako kasni"]
        ] },
        { audience: "Agencije, web trgovine", title: "Praćenje kampanja", steps: [
          ["Svako jutro", "Prikuplja rezultate iz Vaših oglasnih i analitičkih računa"],
          ["Trošak ili rezultat se promijeni", "Traži uzrok: oglas, publiku, odredišnu stranicu ili praćenje"],
          ["Zatim", "Opisuje što je pronašao i predlaže izmjenu"],
          ["Vaša odluka", "Odobravate izmjenu ili ostavljate kako jest", 1],
          ["Nakon Vaše potvrde", "Primjenjuje izmjenu i bilježi što je promijenjeno"],
          ["Tri dana kasnije", "Javlja što se dogodilo"]
        ] }
      ]
    },
    how: {
      title: "Tri stvari određuju što agent radi.",
      items: [
        ["Raspored", "Rutine se pokreću u zadano vrijeme, primjerice izvještaj ponedjeljkom ili dnevna provjera zaliha."],
        ["Događaji", "Nova e-poruka, narudžba, obrazac ili datoteka mogu pokrenuti proces."],
        ["Odobrenje", "Vi određujete koje se radnje izvršavaju same, a koje čekaju Vašu potvrdu."]
      ],
      note: "Agenti mogu pogriješiti. Počinjemo s uskim zadacima, ograničenim pristupom i koracima odobrenja, a širimo ih kad se osjećate sigurno."
    },
    offers: {
      title: "Dva načina za početak.",
      items: [
        {
          id: "private", interest: "Private implementation", name: "Vođena privatna implementacija",
          summary: "Individualni termini s Tamarom na kojima postavljate vlastitu AI infrastrukturu.",
          points: ["Postavljanje i konfiguracija sustava", "Povezivanje alata koje već koristite", "Izrada agenata i njihovih rutina", "Određivanje gdje je potrebno odobrenje"],
          note: "Infrastruktura i računi ostaju Vaši. Naknade za softver i korištenje AI-ja plaćate izravno pružateljima.",
          button: "Zatražite poziv"
        },
        {
          id: "workshops", interest: "Workshop", name: "Radionice uživo u malim grupama",
          summary: "Praktična edukacija za vlasnike tvrtki koji žele sami uvesti autonomne AI sustave.",
          points: ["Uživo, u maloj grupi", "Rad na primjerima iz Vašeg poslovanja", "Okidači, rasporedi i koraci odobrenja", "Znat ćete kako nastaviti samostalno"],
          button: "Prijavite se na listu"
        }
      ]
    },
    about: {
      title: "Radite s Tamarom Martinović.",
      copy: "Tamara je osnivačica Nos Astre, AI inženjerka i softverska developerica s doktoratom i iskustvom u znanstvenom radu. Postavlja agente koji rade neprekidno, poput Hermesa, povezane s Vašom e-poštom, kalendarom i porukama.",
      cv: "Životopis",
      portraitAlt: "Portret Tamare Martinović"
    },
    contact: {
      kicker: "Kontakt",
      title: "Koji posao više ne bi trebao čekati na Vas?",
      copy: "Opišite jedan zadatak koji se ponavlja i alate koje uključuje.",
      workshopCopy: "Ostavite ime i e-poštu i javit ćemo Vam kad termini budu poznati.",
      name: "Vaše ime", email: "Email adresa", company: "Tvrtka", optional: "neobavezno",
      interest: "Zanima me",
      interests: [["Private implementation", "Privatna implementacija"], ["Workshop", "Lista za radionicu"]],
      message: "Koji zadatak želite automatizirati?", placeholder: "Zadatak, koliko se često ponavlja i alati koje koristite.",
      send: { "Private implementation": "Zatražite poziv", "Workshop": "Prijavite se na listu" }, orEmail: "Ili nam pišite na "
    },
    privacy: "Pravila privatnosti"
  }
};

export const contactEmail = "hello@nosastra.co";

const escape = value => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");

// A plain copy of the homepage for visitors and link readers without JavaScript.
export function homeFallback(language) {
  const t = content[language];
  const hr = language === "hr";
  const intro = title => `<div class="section-intro"><h2>${escape(title)}</h2></div>`;
  return `<noscript><main>
    <section class="fallback-hero"><div class="shell"><p class="kicker">${escape(t.hero.kicker)}</p><h1>${escape(t.hero.title)}</h1><p class="hero-copy">${escape(t.hero.copy)}</p><p><a href="${hr ? "/" : "/hr"}">${hr ? "English" : "Hrvatski"}</a></p></div></section>
    <section class="block"><div class="shell">${intro(t.difference.title)}${t.difference.rows.map(([label, bot, agent]) => `<p><strong>${escape(label)}:</strong> ${t.difference.columns[0]}: ${escape(bot)}. ${t.difference.columns[1]}: ${escape(agent)}.</p>`).join("")}</div></section>
    <section class="block"><div class="shell">${intro(t.useCases.title)}<p>${escape(t.useCases.note)}</p>${t.useCases.items.map(({ title, steps }) => `<h3>${escape(title)}</h3><ol>${steps.map(([when, what]) => `<li>${escape(when)}: ${escape(what)}.</li>`).join("")}</ol>`).join("")}</div></section>
    <section class="block"><div class="shell">${intro(t.how.title)}${t.how.items.map(([title, copy]) => `<h3>${escape(title)}</h3><p>${escape(copy)}</p>`).join("")}<p>${escape(t.how.note)}</p></div></section>
    <section class="block"><div class="shell">${intro(t.offers.title)}${t.offers.items.map(o => `<h3>${escape(o.name)}</h3><p>${escape(o.summary)}</p><ul>${o.points.map(p => `<li>${escape(p)}</li>`).join("")}</ul>${o.note ? `<p>${escape(o.note)}</p>` : ""}`).join("")}</div></section>
    <section class="block"><div class="shell">${intro(t.about.title)}<p>${escape(t.about.copy)}</p></div></section>
    <section class="block"><div class="shell">${intro(t.contact.title)}<p>${escape(t.contact.copy)}</p><p><a href="mailto:${contactEmail}">${contactEmail}</a></p></div></section>
  </main></noscript>`;
}
