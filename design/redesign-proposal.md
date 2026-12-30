# nosastra.co redesign: structure and copy for approval

Status: approved and built locally. Not deployed. Change after review: the original olive green and hero image are kept; electric yellow (section 4) is dropped. The client strip (section 3) and Selected work (section 9) are removed from the homepage. Later: the Work page is removed, use cases are multi-step workflows, the bio drops Algorise and the tool list, and the form changes with the chosen offer. `src/home-content.js` holds the current copy.

## 1. Page structure

| # | Section | Anchor | Job |
|---|---------|--------|-----|
| 1 | Header | | Logo, How it works, Offers, Work, About, Contact, language flag |
| 2 | Hero | | Agents versus chatbots; two calls to action |
| 3 | Client strip | | Existing strip, moved just below the hero |
| 4 | Chatbot vs agent | `#difference` | Three-row comparison |
| 5 | Use cases | `#use-cases` | Five cards: trigger, what the agent does, what you approve |
| 6 | How it works | `#how-it-works` | Schedules, events, approval |
| 7 | Offers | `#offers` | Two offers only |
| 8 | About Tamara | `#about` | Photo and background |
| 9 | Selected work | `#work` | Three existing projects, link to the full Work page |
| 10 | Contact | `#contact` | Existing form plus an "I'm interested in" choice |
| 11 | Footer | | Unchanged apart from the tagline; legal details kept |

The current "three services" cards, the service detail rows and the four-step "How we work" are removed.
On mobile the header shows the logo, a Contact button and the flag, with the other links in a menu.

## 2. Copy

### Header

| English | Croatian |
|---|---|
| How it works | Kako radi |
| Offers | Ponuda |
| Work | Radovi |
| About | O Tamari |
| Contact | Kontakt |

### Hero

**EN**
- Kicker: AUTONOMOUS AI AGENTS FOR SMALL BUSINESSES
- Heading: AI that starts work without being asked.
- Text: A chatbot waits for your question. An agent runs on a schedule or reacts to an event, does the steps you have approved and asks you before anything important. We help you set one up in your own business.
- Buttons: Plan a private implementation / See the workshops

**HR**
- Kicker: AUTONOMNI AI AGENTI ZA MALE TVRTKE
- Heading: AI koji počinje raditi i kad ga ne pitate.
- Text: Chatbot čeka Vaše pitanje. Agent radi po rasporedu ili reagira na događaj, izvršava korake koje ste odobrili i pita Vas prije svega važnog. Pomažemo Vam postaviti ga u Vašem poslovanju.
- Buttons: Dogovorite privatnu implementaciju / Pogledajte radionice

### Chatbot vs agent

**EN** — Heading: A chatbot answers. An agent gets on with it.

| | Chatbot | Autonomous agent |
|---|---|---|
| Starts when | You type a prompt | A time arrives or something happens |
| Does | Replies in a chat window | Carries out steps across your tools |
| You | Copy the answer and do the rest | Review and approve where it matters |

**HR** — Heading: Chatbot odgovara. Agent obavlja posao.

| | Chatbot | Autonomni agent |
|---|---|---|
| Kreće kada | Upišete upit | Dođe zadano vrijeme ili se nešto dogodi |
| Što radi | Odgovara u prozoru za razgovor | Izvršava korake u Vašim alatima |
| Vaša uloga | Kopirate odgovor i sami radite ostalo | Pregledavate i odobravate gdje je važno |

### Use cases

**EN** — Heading: Work an agent can take on. Note: Examples of what can be built. Each one depends on your tools, data and rules.

| For | Title | Starts | The agent | You |
|---|---|---|---|---|
| Agencies, professional services | Lead research | Every weekday morning | Researches new companies that match your criteria and drafts a short profile and first message | Choose who to contact and approve the message |
| Any small business | Invoice processing | An invoice arrives by email | Reads it, checks it against your records and prepares the entry | Approve the entry; payments stay with you |
| Ecommerce | Inventory monitoring | On a schedule or when stock changes | Flags low stock and drafts a reorder | Approve before anything is ordered |
| Recruitment companies | Recruitment support | A new application arrives | Summarises it against the role requirements and drafts a reply | Make every hiring decision and approve replies |
| Agencies, ecommerce | Campaign monitoring | Every morning | Collects campaign figures, points out unusual changes and writes a summary | Decide whether to change budgets or ads |

**HR** — Heading: Poslovi koje agent može preuzeti. Note: Primjeri onoga što se može izraditi. Svaki ovisi o Vašim alatima, podacima i pravilima.

| Za | Naslov | Pokretanje | Agent | Vi |
|---|---|---|---|---|
| Agencije, profesionalne usluge | Istraživanje potencijalnih klijenata | Svako radno jutro | Istražuje nove tvrtke prema Vašim kriterijima i priprema kratak profil i prvu poruku | Birate koga kontaktirati i odobravate poruku |
| Svaku malu tvrtku | Obrada računa | Račun stigne e-poštom | Očita ga, usporedi s Vašim evidencijama i pripremi unos | Odobravate unos; plaćanja ostaju kod Vas |
| Web trgovine | Praćenje zaliha | Po rasporedu ili kad se zaliha promijeni | Upozorava na niske zalihe i priprema narudžbu | Odobravate prije nego što se išta naruči |
| Agencije za zapošljavanje | Podrška pri zapošljavanju | Stigne nova prijava | Sažima je prema zahtjevima radnog mjesta i priprema odgovor | Donosite svaku odluku o zapošljavanju i odobravate odgovore |
| Agencije, web trgovine | Praćenje kampanja | Svako jutro | Prikuplja rezultate kampanja, ističe neuobičajene promjene i piše sažetak | Odlučujete o promjenama budžeta i oglasa |

### How it works

**EN** — Heading: Three things decide what an agent does.

1. **Schedules.** Routines run at set times, such as a Monday report or a daily stock check.
2. **Events.** A new email, order, form or file can start a workflow.
3. **Approval.** You decide which actions run on their own and which wait for your yes.

Closing line: Agents can make mistakes. We start with narrow tasks, limited access and approval steps, and widen them when you are comfortable.

**HR** — Heading: Tri stvari određuju što agent radi.

1. **Raspored.** Rutine se pokreću u zadano vrijeme, primjerice izvještaj ponedjeljkom ili dnevna provjera zaliha.
2. **Događaji.** Nova e-poruka, narudžba, obrazac ili datoteka mogu pokrenuti proces.
3. **Odobrenje.** Vi određujete koje se radnje izvršavaju same, a koje čekaju Vašu potvrdu.

Closing line: Agenti mogu pogriješiti. Počinjemo s uskim zadacima, ograničenim pristupom i koracima odobrenja, a širimo ih kad se osjećate sigurno.

### Offers

**EN** — Heading: Two ways to get started.

**Guided private implementation.** Personal sessions with Tamara in which you set up your own AI infrastructure.
- Deploy and configure your setup
- Connect the tools you already use
- Create your agents and their routines
- Decide where approval is required
- Your infrastructure and accounts stay yours. Software and AI usage fees are paid by you to the providers.

Button: Ask about private implementation

**Live small-group workshops.** Practical training for business owners who want to build their own autonomous AI systems.
- Live, in a small group
- Work on examples from your own business
- Learn triggers, schedules and approval steps
- Leave knowing how to continue on your own

Button: Register your interest

**HR** — Heading: Dva načina za početak.

**Vođena privatna implementacija.** Individualni termini s Tamarom na kojima postavljate vlastitu AI infrastrukturu.
- Postavljanje i konfiguracija sustava
- Povezivanje alata koje već koristite
- Izrada agenata i njihovih rutina
- Određivanje gdje je potrebno odobrenje
- Infrastruktura i računi ostaju Vaši. Naknade za softver i korištenje AI-ja plaćate izravno pružateljima.

Button: Raspitajte se o privatnoj implementaciji

**Radionice uživo u malim grupama.** Praktična edukacija za vlasnike tvrtki koji žele sami uvesti autonomne AI sustave.
- Uživo, u maloj grupi
- Rad na primjerima iz Vašeg poslovanja
- Okidači, rasporedi i koraci odobrenja
- Znat ćete kako nastaviti samostalno

Button: Prijavite interes

No prices or dates appear anywhere.

### About

**EN**
- Heading: You work with Tamara Martinović.
- Text: Tamara is the founder of Nos Astra, a software developer and AI engineer. From 2024 to 2026 she developed multi-agent AI systems at Algorise. Before moving into software she worked in research and holds a PhD in biotechnology from the University of Rijeka.
- Tools she works with: Python, FastAPI, LangGraph, RAG, n8n, PostgreSQL, Docker
- Links: CV, LinkedIn, GitHub

**HR**
- Heading: Radite s Tamarom Martinović.
- Text: Tamara je osnivačica Nos Astre, softverska developerica i AI inženjerka. Od 2024. do 2026. razvijala je višeagentske AI sustave u tvrtki Algorise. Prije prelaska u softver bavila se znanstvenim radom i doktorirala biotehnologiju na Sveučilištu u Rijeci.
- Alati: Python, FastAPI, LangGraph, RAG, n8n, PostgreSQL, Docker
- Links: Životopis, LinkedIn, GitHub

Source: tamara.rocks/cv.html.

### Selected work

**EN** — Heading: Software we have built. Text: Client projects and our own products. Link: See all work
**HR** — Heading: Softver koji smo izradili. Text: Projekti za klijente i vlastiti proizvodi. Link: Svi radovi

Cards: Construction site diary, Concept One, Studio KERRI, using their existing descriptions. These are software projects, so they are not presented as agent case studies.

### Contact

**EN**
- Heading: Which work should stop waiting for you?
- Text: Describe one task that repeats and the tools it involves.
- New field "I'm interested in": Private implementation / Workshop / Not sure yet
- Button: Send enquiry

**HR**
- Heading: Koji posao više ne bi trebao čekati na Vas?
- Text: Opišite jedan zadatak koji se ponavlja i alate koje uključuje.
- New field "Zanima me": Privatna implementacija / Radionica / Još nisam siguran/na
- Button: Pošaljite upit

## 3. Metadata

| | English | Croatian |
|---|---|---|
| Home title | Nos Astra: Autonomous AI Agents for Small Businesses | Nos Astra: autonomni AI agenti za male tvrtke |
| Description | Guided implementation and live workshops that help small businesses set up always-on AI agents with schedules, event triggers and human approval. | Vođena implementacija i radionice uživo za male tvrtke koje žele AI agente s rasporedima, okidačima i ljudskim odobrenjem. |
| Footer tagline | Autonomous AI agents | Autonomni AI agenti |
| Share image alt | Nos Astra: autonomous AI agents for small businesses | Nos Astra: autonomni AI agenti za male tvrtke |

Also updated: Open Graph and Twitter tags, structured data (two `Service` entries, no prices), the no-JavaScript fallback in both languages, `vite.config.js` share pages, `llms.txt`, `sitemap.xml` dates and `README.md`.

Work and project pages: "Have something you'd like to build?" becomes "Want an agent working in your business?" / "Želite agenta u svom poslovanju?"

## 4. Visual direction

- Background near-black `#0B0B0C`, panels `#151517`, text `#F2F2F0`
- Silver `#B9BDC4` for secondary text and rules
- Electric yellow `#F5F000` for buttons, key words and the logo facet
- Logo shape and wordmark unchanged; olive becomes yellow (header, footer, favicon, privacy pages, cursors)
- Existing star sculpture stays as the hero image, with its olive reflections regraded to silver and yellow
- Remove the spinning logo facet and the rotating and sheen effects on buttons; the client strip keeps its pause control
- No robots, brains or circuit imagery
