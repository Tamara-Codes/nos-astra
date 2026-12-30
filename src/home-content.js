// Homepage copy. Shared by the React page (src/main.jsx) and by the
// build, which renders the no-JavaScript fallback from it.
export const content = {
    nav: { how: "How it works", offers: "Offers", about: "About", contact: "Contact", menu: "Menu", label: "Main navigation" },
    title: "Nos Astra: AI Agent Setup and Training for Small Businesses",
    description: "We help small businesses set up their own AI agents, in personal implementation sessions or small live workshops. You own the accounts and stay in control.",
    shareAlt: "Nos Astra: AI agent setup and training for small businesses",
    tagline: "AI agent setup and training",
    hero: {
      kicker: "AI agent setup and training for small businesses",
      title: "We help you put AI agents to work in your business.",
      copy: "Not another app to subscribe to. We sit down with you, set up agents around your own tools and teach you to run them. They work on schedules and react to events, and you approve what matters.",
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
      title: "What we can set up with you.",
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
      title: "Two ways to work with us.",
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
};

export const contactEmail = "hello@nosastra.co";

const escape = value => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");

// A plain copy of the homepage for visitors and link readers without JavaScript.
export function homeFallback() {
  const t = content;
  const intro = title => `<div class="section-intro"><h2>${escape(title)}</h2></div>`;
  return `<noscript><main>
    <section class="fallback-hero"><div class="shell"><p class="kicker">${escape(t.hero.kicker)}</p><h1>${escape(t.hero.title)}</h1><p class="hero-copy">${escape(t.hero.copy)}</p></div></section>
    <section class="block"><div class="shell">${intro(t.difference.title)}${t.difference.rows.map(([label, bot, agent]) => `<p><strong>${escape(label)}:</strong> ${t.difference.columns[0]}: ${escape(bot)}. ${t.difference.columns[1]}: ${escape(agent)}.</p>`).join("")}</div></section>
    <section class="block"><div class="shell">${intro(t.useCases.title)}<p>${escape(t.useCases.note)}</p>${t.useCases.items.map(({ title, steps }) => `<h3>${escape(title)}</h3><ol>${steps.map(([when, what]) => `<li>${escape(when)}: ${escape(what)}.</li>`).join("")}</ol>`).join("")}</div></section>
    <section class="block"><div class="shell">${intro(t.how.title)}${t.how.items.map(([title, copy]) => `<h3>${escape(title)}</h3><p>${escape(copy)}</p>`).join("")}<p>${escape(t.how.note)}</p></div></section>
    <section class="block"><div class="shell">${intro(t.offers.title)}${t.offers.items.map(o => `<h3>${escape(o.name)}</h3><p>${escape(o.summary)}</p><ul>${o.points.map(p => `<li>${escape(p)}</li>`).join("")}</ul>${o.note ? `<p>${escape(o.note)}</p>` : ""}`).join("")}</div></section>
    <section class="block"><div class="shell">${intro(t.about.title)}<p>${escape(t.about.copy)}</p></div></section>
    <section class="block"><div class="shell">${intro(t.contact.title)}<p>${escape(t.contact.copy)}</p><p><a href="mailto:${contactEmail}">${contactEmail}</a></p></div></section>
  </main></noscript>`;
}
