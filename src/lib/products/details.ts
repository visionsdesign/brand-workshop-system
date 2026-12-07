// The extra detail shown on each package's own page (packages.visionsdesign.co.uk/<id>).
// Prices and inclusions live in catalogue.ts; this file adds who each package is
// for, how the work runs and the questions people ask. Draft copy: review before launch.
// Keep answers to facts we stand behind. Anything not settled yet (notice periods,
// refunds, exactly when a balance is due) points to the terms instead.

export interface Faq {
  q: string;
  a: string;
}

export interface Step {
  title: string;
  text: string;
}

export interface PackageDetail {
  /** One or two sentences: the business this package suits */
  forWho: string;
  /** Questions about this package only, shown before the category questions */
  faqs?: Faq[];
}

export const DETAILS: Record<string, PackageDetail> = {
  // Growth
  'content-autopilot': {
    forWho:
      'Businesses that know they should be blogging but never find the time, and want a steady flow of search-ready content without writing it themselves.',
    faqs: [
      {
        q: 'What do I need to do?',
        a: 'Very little. We set it all up, agree your brand voice and topics with you, and connect it to your website. After that new articles are published for you, and you can ask us to change the focus at any time.',
      },
      {
        q: 'Will it work with my website?',
        a: 'It works with WordPress, Shopify, Wix, Webflow, HubSpot and most other website platforms. Not sure about yours? Ask us before you buy.',
      },
      {
        q: 'How is this different from Grow?',
        a: 'Content Autopilot is about volume: lots of search-ready articles published for you, quickly. Grow adds hands-on SEO across your whole site, conversion work and a strategy call each quarter.',
      },
      {
        q: 'How long does the Christmas deal price last?',
        a: 'Buy before the deal ends and you keep the Christmas deal price for as long as you stay on the plan, with the usual 12-month minimum.',
      },
    ],
  },
  'grow-local': {
    forWho:
      'Local businesses, trades and single-site services that win most of their work from people searching nearby.',
  },
  grow: {
    forWho:
      'Established businesses ready to grow enquiries steadily across the whole site, not just in their local area.',
  },
  'grow-plus': {
    forWho:
      'Businesses that want results sooner, with paid search working alongside SEO and content from the start.',
    faqs: [
      {
        q: 'Is the Google Ads spend included?',
        a: 'No. The package covers managing your ads. The ad spend itself is paid to Google separately, so you stay in control of how much you spend.',
      },
    ],
  },

  // Hosting
  'essential-hosting': {
    forWho:
      'Businesses with a site they are happy to update themselves, who need it kept online, secure and backed up.',
    faqs: [
      {
        q: 'What if I need a change made?',
        a: 'We are happy to help. Changes on Essential Hosting are billed at our hourly rate, and we agree the work with you first. If you expect regular changes, the Care Plan includes an hour every month.',
      },
    ],
  },
  'care-plan': {
    forWho:
      'Most businesses: you would rather we kept the site updated and safe, with time each month for small changes.',
  },
  'dedicated-server': {
    forWho:
      'Busy or business-critical sites, such as shops and booking systems, that need their own server and a fast response.',
  },

  // Retainers
  'retainer-5': {
    forWho: 'Businesses with a steady trickle of small jobs: social graphics, website tweaks, an email or a flyer here and there.',
  },
  'retainer-10': {
    forWho: 'Busy marketing teams that need regular design and website support, and want it planned ahead each month.',
  },
  'retainer-20': {
    forWho: 'Growing businesses that need an extra design and development team without hiring one.',
  },

  // Web
  'web-launch': {
    forWho:
      'New and smaller businesses that need a professional, mobile-ready site quickly, without a bespoke design budget.',
  },
  'web-business': {
    forWho: 'Growing businesses that need a site designed around them, with a blog they can keep up to date themselves.',
  },
  'web-pro': {
    forWho: 'Businesses whose website needs to do more: take bookings, connect to a CRM or sell products online.',
  },

  // Video
  'video-social': {
    forWho: 'Businesses that want a set of short, scroll-stopping videos for their social channels.',
  },
  'video-brand-film': {
    forWho: 'Businesses that want one strong film to tell their story on the website, plus cut-downs to share on social.',
  },
  'video-pro': {
    forWho: 'Launches, campaigns and brands that need a fully scripted production with motion graphics.',
  },

  // Branding
  'brand-starter': {
    forWho: 'New businesses, or ones with a home-made logo, that need to look consistent from day one.',
  },
  'brand-identity': {
    forWho: 'Businesses that have outgrown their look and want a full identity built on a clear brand strategy.',
  },
  'brand-dna': {
    forWho:
      'Businesses repositioning or scaling, that need their strategy, voice and identity agreed and written down in one place.',
  },

  // Culture
  'culture-essentials': {
    forWho:
      'Smaller and growing teams that want their mission and values written down and somewhere simple to point new starters to.',
    faqs: [
      {
        q: 'What do we need to give you?',
        a: 'Whatever you have: notes, an old values list, a founder’s story, even a few voice notes. We shape it into clear, on-brand copy and you approve it.',
      },
    ],
  },
  'culture-deck': {
    forWho:
      'Remote and hybrid teams that want everyone, wherever they work, to understand how the business thinks, works and looks after its people.',
  },
  'culture-hub': {
    forWho:
      'Growing businesses that want one trusted place for culture, onboarding and the staff handbook, with each person signing in with their own login.',
    faqs: [
      {
        q: 'We already have a handbook. Can you use it?',
        a: 'Yes. We can work from your existing handbook, rewrite it in your brand voice and turn it into easy-to-read pages online. Policy wording should still be checked by your HR adviser or solicitor.',
      },
    ],
  },
};

/** How the work runs, from paying to delivery. One set per category. */
export const PROCESS: Record<string, Step[]> = {
  growth: [
    { title: 'Sign up', text: 'Set up your monthly plan by Direct Debit or card. It takes a couple of minutes.' },
    { title: 'Onboarding', text: 'Tell us about your business, goals and competitors, and give us access to your site and accounts.' },
    { title: 'Plan', text: 'We review where you stand today and agree the priorities for your first months.' },
    { title: 'Monthly work', text: 'We get on with the work every month and send you a report on what we did and what changed.' },
  ],
  hosting: [
    { title: 'Sign up', text: 'Set up your monthly plan by Direct Debit or card. It takes a couple of minutes.' },
    { title: 'Onboarding', text: 'Send us your domain and current hosting details through our onboarding form.' },
    { title: 'Set up', text: 'We get in touch to plan the setup and agree when your site goes live with us.' },
    { title: 'Looked after', text: 'We keep your site online, backed up and monitored, and you contact us whenever you need help.' },
  ],
  retainers: [
    { title: 'Sign up', text: 'Set up your monthly plan by Direct Debit or card. It takes a couple of minutes.' },
    { title: 'Onboarding', text: 'Share your brand assets, logins and the first things on your list through our onboarding form.' },
    { title: 'Plan', text: 'We agree priorities with you and schedule the work, on a planning call where your plan includes one.' },
    { title: 'Monthly work', text: 'Send requests as they come up. We do the work and send you a summary of the hours used each month.' },
  ],
  web: [
    { title: 'Book', text: 'Pay the deposit to book your project and secure your place in our schedule.' },
    { title: 'Onboarding and kickoff', text: 'Share your content, brand assets and goals, then we meet to agree the plan.' },
    { title: 'Design', text: 'We design your site and refine it with you over the revision rounds in your package.' },
    { title: 'Build and launch', text: 'We build, test and launch the site. The balance is invoiced as set out in our terms.' },
  ],
  video: [
    { title: 'Book', text: 'Pay the deposit to book your project and secure your shoot dates.' },
    { title: 'Plan', text: 'We agree the ideas, locations and people, and script the film where your package includes it.' },
    { title: 'Shoot', text: 'Our crew films on the day or days in your package.' },
    { title: 'Edit and deliver', text: 'We edit, refine with your feedback and deliver files ready to post. The balance is invoiced as set out in our terms.' },
  ],
  culture: [
    { title: 'Book', text: 'Pay the deposit to book your project and secure your place in our schedule.' },
    { title: 'Workshop', text: 'We get to know your culture and shape your mission, values and story with you, in a workshop on Culture Deck and Culture Hub.' },
    { title: 'Create', text: 'We write and design your private culture space, then refine it with you.' },
    { title: 'Launch and share', text: 'We set up access for your team and show you how to keep it up to date. The balance is invoiced as set out in our terms.' },
  ],
  branding: [
    { title: 'Book', text: 'Pay the deposit to book your project and secure your place in our schedule.' },
    { title: 'Discovery', text: 'We get to know your business, through the Brand DNA workshop on Brand Identity and Brand DNA.' },
    { title: 'Design', text: 'We develop your identity and refine it with you.' },
    { title: 'Hand over', text: 'You get your final files and guidelines, ready to use. The balance is invoiced as set out in our terms.' },
  ],
};

/** Questions that apply to every package in a category */
export const CATEGORY_FAQS: Record<string, Faq[]> = {
  growth: [
    {
      q: 'How soon will I see results?',
      a: 'SEO and content build over months rather than weeks, which is why growth plans run for at least 12 months. Your monthly report shows what we did and how things are moving.',
    },
    {
      q: 'Do I need a new website first?',
      a: 'Not usually. We work with the site you have. If something is holding it back, we will tell you and explain the options.',
    },
  ],
  retainers: [
    {
      q: 'What can we use the hours for?',
      a: 'Design and development across your brand and website: ad creative, social and email design, print, presentations, eBooks and reports, illustration, website updates, new pages and small features.',
    },
    {
      q: 'What if we need more hours one month?',
      a: 'Just ask. Extra hours are charged at our hourly rate, agreed with you before we start. If you regularly need more, you can move up a plan.',
    },
    {
      q: 'Is there a minimum term?',
      a: 'Yes, 3 months, then the plan carries on month to month until you ask us to stop. The details are in our terms.',
    },
  ],
  web: [
    {
      q: 'What do I need to give you?',
      a: 'Your logo and brand assets, your content (or help from us writing it, where your package includes copy), and quick feedback at each stage. Timescales depend on getting these on time.',
    },
    {
      q: 'Can I add hosting?',
      a: 'Yes. We recommend pairing a new site with the Care Plan, so it stays updated and secure after launch.',
    },
  ],
  video: [
    {
      q: 'Where do you film?',
      a: 'Usually at your premises or another location we agree with you during planning.',
    },
  ],
  culture: [
    {
      q: 'Who can see it?',
      a: 'Only your team. Culture Essentials and Culture Deck are protected with a password you share with staff. Culture Hub gives each team member their own login.',
    },
    {
      q: 'Can we update it ourselves?',
      a: 'Yes. You can edit the text and add new videos as your team grows and things change, and we show you how at handover.',
    },
    {
      q: 'Is it only for remote teams?',
      a: 'No. It works for any team, but it is especially useful when people rarely share an office, because everyone gets the same welcome and the same story.',
    },
  ],
  branding: [
    {
      q: 'Will I own the final logo and files?',
      a: 'Yes. Once the project is paid in full, the final deliverables are yours. The details are in our terms.',
    },
  ],
};

export interface Suggestion {
  /** Package id to suggest */
  id: string;
  /** Why it pairs well with the package being viewed: one sentence */
  why: string;
}

/**
 * "Goes well with" on project pages. Suggestions only for now: each links to
 * the other package's page. They aren't added to the same checkout.
 */
export const SUGGESTIONS: Record<string, Suggestion[]> = {
  'web-launch': [
    { id: 'care-plan', why: 'Keeps your new site updated and secure after launch, with an hour of changes every month.' },
    { id: 'grow-local', why: 'Helps people nearby find your new site when they search for what you do.' },
  ],
  'web-business': [
    { id: 'care-plan', why: 'Keeps your new site updated and secure after launch, with an hour of changes every month.' },
    { id: 'grow', why: 'Puts your new blog to work with fresh articles and site-wide SEO every month.' },
  ],
  'web-pro': [
    { id: 'dedicated-server', why: 'Your own server and a staging site, for a busy site with a shop or integrations.' },
    { id: 'care-plan', why: 'Or keep it updated and secure on shared hosting, with an hour of changes every month.' },
  ],
  'video-social': [
    { id: 'grow-local', why: 'Pairs your new videos with a stronger presence in local search.' },
  ],
  'video-brand-film': [
    { id: 'web-business', why: 'A custom-designed site that gives your film a home worth landing on.' },
  ],
  'video-pro': [
    { id: 'grow-plus', why: 'SEO, content and paid search to put your production in front of the right people.' },
  ],
  'brand-starter': [
    { id: 'web-launch', why: 'Put your new look online with a sharp, mobile-ready site.' },
    { id: 'video-social', why: 'Short videos that bring your new brand to life on social.' },
  ],
  'brand-identity': [
    { id: 'web-business', why: 'A custom-designed site built on your new identity.' },
    { id: 'video-brand-film', why: 'A hero film that tells your story in your new look.' },
  ],
  'culture-essentials': [
    { id: 'brand-starter', why: 'Give your culture page a consistent look with a logo, palette and typography.' },
    { id: 'video-social', why: 'Short videos to welcome new starters and show how things work.' },
  ],
  'culture-deck': [
    { id: 'brand-identity', why: 'A full identity, built on a Brand DNA workshop, for your culture deck to wear.' },
    { id: 'video-social', why: 'Short videos to welcome new starters and show how things work.' },
  ],
  'culture-hub': [
    { id: 'brand-dna', why: 'Strategy, voice and identity agreed first, so your culture and brand say the same thing.' },
    { id: 'video-brand-film', why: 'A film that tells your story to new starters on day one.' },
  ],
  'brand-dna': [
    { id: 'web-pro', why: 'A bespoke site built around your new positioning and voice.' },
    { id: 'video-pro', why: 'A scripted production that brings your Brand DNA to life.' },
  ],
};
