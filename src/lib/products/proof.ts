// Testimonials and case studies for the package pages, taken from
// visionsdesign.co.uk (case study pages and the Clutch reviews on the homepage).
// Quotes are word for word from the site: don't edit them.
//
// `packages` takes package ids (e.g. 'web-business') or category ids (e.g. 'growth').
// A package page shows up to three of each, package matches first.
// A section stays hidden while it has nothing to show.

export interface Testimonial {
  quote: string;
  name: string;
  /** e.g. "Managing Director, Example Ltd" */
  role: string;
  /** Where the quote comes from, shown small under the name */
  source?: 'Clutch review' | 'Case study';
  packages: string[];
}

export interface CaseStudy {
  client: string;
  /** The services we delivered, e.g. "Branding, web design and development" */
  title: string;
  summary: string;
  /** A headline result, e.g. "3x more enquiries in 6 months" */
  result?: string;
  /** Path under /public or a full URL */
  image?: string;
  url?: string;
  packages: string[];
}

const SITE = 'https://www.visionsdesign.co.uk/case-studies';
const CDN = 'https://cdn.prod.website-files.com/65311e27941d4646368c9baf';

export const TESTIMONIALS: Testimonial[] = [
  // Web
  { quote: 'We now have a fantastic website.', name: 'Nigel Goulden', role: 'Director, G A Fabrication Services Ltd', source: 'Clutch review', packages: ['web-launch'] },
  { quote: 'Their project management was excellent throughout.', name: 'Chris Muñoz', role: 'Head of Brand, Martin Aitken & Co Ltd', source: 'Clutch review', packages: ['web-launch'] },
  { quote: 'They had a unique approach to designing websites.', name: 'Jade Howard', role: 'QA & Social Media Admin, NLCS International', source: 'Clutch review', packages: ['web-launch'] },
  { quote: 'They have an impressive design team that goes the extra mile in user research.', name: 'Sam West', role: 'Design Manager, Innerspace', source: 'Case study', packages: ['web-business'] },
  { quote: "We are impressed with Visions Design's great designs and communication.", name: 'Karolina Arthur', role: 'Sr Web & Analytics Manager, Vets Now', source: 'Clutch review', packages: ['web-business'] },
  { quote: "Wouldn't hesitate to recommend to anyone who is looking for web design or branding as my experience from start to finish has been outstanding.", name: 'Richard Brierley-Jones', role: 'Managing Director, Cape Executive', source: 'Clutch review', packages: ['web-business', 'brand-identity'] },
  { quote: 'Their ability to translate complex growth strategies into a seamless, high-converting digital experience stood out.', name: 'Brad Mac', role: 'CEO, Unreasonable', source: 'Case study', packages: ['web-pro'] },
  { quote: 'They were organised and highly knowledgeable in their field.', name: 'Ed Measey', role: 'Senior Operations, CBTax', source: 'Case study', packages: ['web-pro'] },
  { quote: 'Thank you Visions team! This is the first time putting together a website didn’t feel like work and we love the finished product.', name: 'Kent Taggart', role: 'CEO, Mender', source: 'Case study', packages: ['web-pro', 'web-launch'] },

  // Branding
  { quote: "We've had a lot of positive feedback on the look and design, and we are extremely happy with it.", name: 'Thom Kirwan-Evans', role: 'Co-founder, Origami Labs', source: 'Case study', packages: ['brand-starter'] },
  { quote: 'They showed remarkable flexibility and adaptability.', name: 'Marc Sneath', role: 'Global Brand Manager, Magnum Industries Limited', source: 'Clutch review', packages: ['brand-starter'] },
  { quote: "I like the company's culture, and the people who work there love what they do.", name: 'Sherry Li', role: 'CEO, OfferBee', source: 'Case study', packages: ['brand-starter'] },
  { quote: 'Visions Design genuinely cares about our sector and has previous experience working with companies like us.', name: 'Dionne Wood', role: 'Marketing Manager, Pebbles Care', source: 'Case study', packages: ['brand-identity'] },
  { quote: 'Their hard work and engagement in creating our website showed throughout the project.', name: 'Jade Avison', role: 'Executive Assistant, Blue Ribbon', source: 'Clutch review', packages: ['brand-identity'] },
  { quote: "Visions Design's incredible design team nailed what we were looking for.", name: 'Nicolas Baxter', role: 'Founder & Director, System7', source: 'Case study', packages: ['brand-dna'] },
  { quote: 'We’ve received consistent praise from clients and partners on the website’s design and the creativity behind our mascot.', name: 'David Dinsmore', role: 'Co-Founder, Lemonade', source: 'Case study', packages: ['brand-dna'] },
  { quote: 'Their organized approach, combined with regular check-ins and progress updates, gave us confidence.', name: 'David Dinsmore', role: 'Co-Founder, Lemonade Limited', source: 'Clutch review', packages: ['grow', 'grow-plus'] },

  // Hosting: this client's review highlights our support with site maintenance
  { quote: 'They showed lots of patience and understanding when working with us.', name: 'Rosie Benson', role: 'Board Director, Margaret Morris Movement International', source: 'Clutch review', packages: ['hosting'] },
];

export const CASE_STUDIES: CaseStudy[] = [
  // Web
  { client: 'Seriouswork', title: 'Web design and development', summary: 'SERIOUSWORK is a LEGO® Serious Play® facilitator training provider.', image: `${CDN}/672201f747d04595086184d5_sw-thumbnail.webp`, url: `${SITE}/seriouswork`, packages: ['web-launch'] },
  { client: 'Argyle', title: 'Branding, web design and development', summary: 'Argyle North West Construction are a quality construction company with a focus on excellence and high client satisfaction.', image: `${CDN}/65b14d5b1753bc4e00509e31_argyle-thumbnail.webp`, url: `${SITE}/argyle`, packages: ['web-launch'] },
  { client: 'Innerspace', title: 'Web design and development', summary: 'Innerspace is a collaborative team of creative and talented individuals who provide amazing interior solutions.', image: `${CDN}/65fc22872e0b063b3c4cb5a8_innerspace-website2.webp`, url: `${SITE}/innerspace`, packages: ['web-business'] },
  { client: 'CBTax', title: 'Web design and development', summary: 'The fastest-growing global tax consultancy, specialising in R&D tax incentives across the UK, Ireland, USA and UAE.', image: `${CDN}/6a576a2e1cba8fdcabb57006_cbtax-laptop-square.png`, url: `${SITE}/cb-tax`, packages: ['web-business'] },
  { client: 'Pebbles Care', title: 'Branding and web design', summary: 'With 45 residential homes and two independent schools so far, Pebbles Care is driven by innovation, excellence and dedication.', image: `${CDN}/65fc233c7abbb3ff4acc0477_pebbles-tote-bag.webp`, url: `${SITE}/pebbles-care`, packages: ['web-business', 'brand-identity'] },
  { client: 'Unreasonable', title: 'Branding, web design and development', summary: 'Unreasonable don’t chase algorithms, they chase goosebumps.', image: `${CDN}/67b35c9c197a890c6fb86be9_Unreasonable%20thumbnail%20V2.5.png`, url: `${SITE}/unreasonable`, packages: ['web-pro'] },
  { client: 'Linguana', title: 'Branding, web design and development', summary: 'Linguana helps content creators localise and monetise their videos for global audiences.', image: `${CDN}/68baa4ad3f9b7bd86aa8bf9c_linguana-thumbnail.jpg`, url: `${SITE}/linguana`, packages: ['web-pro'] },
  { client: 'OpenWorld', title: 'Web design and development', summary: 'OpenWorld is a Web3 advisory firm helping crypto projects grow through expert strategy, regulation, and token design.', image: `${CDN}/68e3828a7f1fe39fa42ba8a2_thumbnail.webp`, url: `${SITE}/openworld`, packages: ['web-pro'] },

  // Growth
  { client: 'Mender', title: 'Web design and digital marketing', summary: 'Mender is a sustainable and planet-focused ITAD (IT Asset Disposition) company based in Texas, US.', image: `${CDN}/65fc22c16d9da3dc95a482e7_mender-bear.webp`, url: `${SITE}/mender`, packages: ['growth'] },

  // Branding
  { client: 'Layer Z', title: 'Branding', summary: 'Layer Z are a new brand bringing a personalised marketing platform into the world.', image: `${CDN}/660d580151cd9d5392cff0b2_layer-z-case-study-thumbnail.webp`, url: `${SITE}/layer-z`, packages: ['brand-starter'] },
  { client: 'Origami Labs', title: 'Branding', summary: 'Origami Labs solves problems through extensive research, using tools such as artificial intelligence and autonomous systems.', image: `${CDN}/65fc2318c64c8a1acca1ab16_origami-labs-apple-watch.webp`, url: `${SITE}/origami-labs`, packages: ['brand-starter'] },
  { client: 'Concept X', title: 'Branding, web design and development', summary: 'Concept X uses the power of artificial intelligence to carry out automated inspections of infrastructure.', image: `${CDN}/65fc2251e4b47d346d908364_concept-x-drone-square.webp`, url: `${SITE}/concept-x`, packages: ['brand-starter'] },
  { client: 'OfferBee', title: 'Branding and web design', summary: 'OfferBee is a real estate marketplace platform that aims to simplify and modernise the home buying and selling experience.', image: `${CDN}/680752dd479ffd89e4396298_offerbee-thumbanil.png`, url: `${SITE}/offerbee`, packages: ['brand-identity'] },
  { client: 'Lemonade', title: 'Branding, web design and development', summary: 'Lemonade is a full-funnel performance marketing agency.', image: `${CDN}/67642c09dd7b53a3feb0e74e_Frame%20212.png`, url: `${SITE}/lemonade`, packages: ['brand-identity'] },
  { client: 'System7', title: 'Branding, web design and development', summary: 'System 7 are transforming marketing and sales with AI.', image: `${CDN}/67b35a2a2d80c8fd71d98568_Logo.png`, url: `${SITE}/system7`, packages: ['brand-dna'] },
  { client: 'Black X', title: 'Branding, web design and development', summary: 'Black is a cutting-edge smart lock company.', image: `${CDN}/6688042749f675709db87f47_Thumbnail.png`, url: `${SITE}/black`, packages: ['brand-dna'] },
  { client: 'Nine Sixteen Studio', title: 'Branding, web design and development', summary: 'NineSixteen is a creator-founded studio turning SaaS product stories into premium, high-conversion content.', image: `${CDN}/68d3ef673eb3df1cc3df416f_nine-sixteen-thumbnail.webp`, url: `${SITE}/nine-sixteen-studio`, packages: ['brand-dna'] },
];

const MAX = 3;

/** Package matches first, then category matches, up to three */
function pick<T extends { packages: string[] }>(items: T[], packageId: string, categoryId: string): T[] {
  const exact = items.filter((i) => i.packages.includes(packageId));
  const broad = items.filter((i) => !i.packages.includes(packageId) && i.packages.includes(categoryId));
  return [...exact, ...broad].slice(0, MAX);
}

export const testimonialsFor = (packageId: string, categoryId: string) => pick(TESTIMONIALS, packageId, categoryId);
export const caseStudiesFor = (packageId: string, categoryId: string) => pick(CASE_STUDIES, packageId, categoryId);
