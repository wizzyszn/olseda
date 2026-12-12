import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const out = join(root, 'dist/site');
const domain = 'https://olsedaevents.co.uk';
const phoneDisplay = '+44 7523 288220';
const phoneHref = '+447523288220';
const email = 'info@olsedaevents.co.uk';
const instagram = 'https://www.instagram.com/eventsbyolseda';
const tiktok = 'https://www.tiktok.com/@eventsbyolseda';
const socialHandle = '@eventsbyolseda';
const googleReviews = 'https://www.google.com/search?hl=en-GB&q=EventsbyOlseda&kgmid=%2Fg%2F11zy0ltf54#lrd=0x48774f006a4959a9:0xd5c8ededc51d7eae,1,,,,';
const assetVersion = Date.now().toString(36);
const buildDate = new Date().toISOString().slice(0, 10);
const siteName = 'Olseda Events';
const alternateName = 'EventsbyOlseda';
const siteLogo = 'olseda-logo-christmas.svg';
const businessId = `${domain}/#business`;
const websiteId = `${domain}/#website`;
const defaultRobots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
const businessAddress = {
  '@type': 'PostalAddress',
  streetAddress: '210 Edinburgh Road',
  addressLocality: 'Nuneaton',
  addressRegion: 'Warwickshire',
  postalCode: 'CV10 9FP',
  addressCountry: 'GB'
};
const serviceArea = [
  { '@type': 'City', name: 'Nuneaton' },
  { '@type': 'AdministrativeArea', name: 'Warwickshire' },
  { '@type': 'Country', name: 'United Kingdom' }
];

const routes = [
  '/', '/services/', '/services/event-decoration/', '/services/private-catering/',
  '/services/drinks-services/', '/services/kids-experiences/', '/services/rentals/', '/about/',
  '/how-it-works/', '/reviews/', '/faq/', '/book-your-event/', '/privacy-policy/'
];

const serviceCatalog = [
  { name: 'Event Decoration', path: '/services/event-decoration/', cardImage: 'event-decoration/white-green-table-styling.webp', blurb: 'Creative styling that sets the tone.' },
  { name: 'Private Catering', path: '/services/private-catering/', cardImage: 'private-catering-hero-v2.webp', blurb: 'Generous food planned around your guests.' },
  { name: 'Drinks Services', path: '/services/drinks-services/', cardImage: 'drinks/garden-drinks-table.webp', blurb: 'Refreshments and drinks stations for the occasion.' },
  { name: "Kids' Experiences", path: '/services/kids-experiences/', cardImage: 'kids/blue-bow-gift-bags.webp', blurb: 'Thoughtful details for younger guests.' },
  { name: 'Event Rentals', path: '/services/rentals/', cardImage: 'rentals/gold-chiavari-table-setting.webp', blurb: 'Chairs, tables and practical event hire.' }
];

const heroImages = {
  '/': ['hero-table-wide.webp', 'An elegant blue, white and gold table setting prepared for an Olseda event'],
  '/services/': ['hero-table-wide.webp', 'An elegant blue, white and gold table setting prepared for an Olseda event'],
  '/services/event-decoration/': ['event-decoration/emerald-green-wedding-arch.webp', 'An emerald green and gold wedding ceremony setup with a floral arch, draped table and gold chairs'],
  '/services/private-catering/': ['private-catering-hero-v2.webp', 'A beautifully presented private catering table with Nigerian dishes, pastries and individual meals'],
  '/services/drinks-services/': ['drinks/birthday-cocktail-hero.webp', 'A festive cocktail table with citrus drinks, bottles, flowers and a mirrored disco ball'],
  '/services/kids-experiences/': ['kids-experiences.webp', "Colourful gift bags and celebration details prepared for a children's party"],
  '/services/rentals/': ['rentals/reception-table-setting.webp', 'Rows of round tables dressed in white linen with gold Chiavari chairs in a reception room'],
  '/about/': ['about-olseda.webp', 'An Olseda event stylist arranging white floral decorations'],
  '/how-it-works/': ['hero-table-wide.webp', 'An elegant blue, white and gold table setting prepared for an Olseda event'],
  '/reviews/': ['hero-table-wide.webp', 'An elegant blue, white and gold table setting prepared for an Olseda event'],
  '/faq/': ['hero-table-wide.webp', 'An elegant blue, white and gold table setting prepared for an Olseda event']
};

const ogImageMap = {
  '/': ['og-home.jpg', 'Event decor and party catering table setting by Olseda Events in Nuneaton'],
  '/services/': ['og-home.jpg', 'Party decor and event catering services by Olseda Events'],
  '/services/event-decoration/': ['og-event-decoration.jpg', 'Wedding decor with an emerald green and gold ceremony arch styled by Olseda Events'],
  '/services/private-catering/': ['og-private-catering.jpg', 'Party catering spread prepared by Olseda Events, a trusted event caterer'],
  '/services/drinks-services/': ['og-drinks.jpg', 'Party drinks station with citrus refreshments and event styling'],
  '/services/kids-experiences/': ['og-kids.jpg', "Colourful children's party bags and celebration details"],
  '/services/rentals/': ['og-rentals.jpg', 'Round tables dressed in white linen with gold Chiavari chairs for event hire'],
  '/about/': ['og-about.jpg', 'An Olseda Events stylist arranging event decor with white floral decorations'],
  '/how-it-works/': ['og-home.jpg', 'An elegant event decor table styled by Olseda Events'],
  '/reviews/': ['og-about.jpg', 'An Olseda Events stylist arranging party decor'],
  '/faq/': ['og-home.jpg', 'Event decor table styled by Olseda Events'],
  '/book-your-event/': ['og-home.jpg', 'Book your event caterer and party decor specialist — Olseda Events'],
  '/privacy-policy/': ['og-home.jpg', 'EventsbyOlseda event styling']
};

const pageLabels = {
  '/services/': 'Services',
  '/services/event-decoration/': 'Event Decoration',
  '/services/private-catering/': 'Private Catering',
  '/services/drinks-services/': 'Drinks Services',
  '/services/kids-experiences/': "Kids' Experiences",
  '/services/rentals/': 'Event Rentals',
  '/about/': 'About',
  '/how-it-works/': 'How It Works',
  '/reviews/': 'Reviews',
  '/faq/': 'FAQs',
  '/book-your-event/': 'Contact',
  '/privacy-policy/': 'Privacy'
};

const pageKeywords = {
  '/': 'Party decor, Event decor, Event caterer, Party catering, Event decoration, Event styling, Nuneaton events',
  '/services/': 'Event decor, Party decor, Event caterer, Party catering, Drinks services, Kids party experiences, Event rentals, Nuneaton',
  '/services/event-decoration/': 'Event decor, Party decor, Wedding decor, Birthday decor, Event styling, Tablescape styling, Backdrop hire, Nuneaton',
  '/services/private-catering/': 'Event caterer, Party caterer, Party catering, Private catering, Wedding catering, Birthday catering, Nuneaton',
  '/services/drinks-services/': 'Party drinks, Cocktail service, Mocktail bar, Drinks station, Wedding drinks, Nuneaton',
  '/services/kids-experiences/': "Kids party decor, Children's party bags, Kids party experience, Birthday party favours, Nuneaton",
  '/services/rentals/': 'Event rentals, Chair hire, Table hire, Chiavari chairs, Event furniture hire, Party hire Nuneaton',
  '/about/': 'Event caterer, Event decor, Party decor, Party caterer, Olseda Events Nuneaton',
  '/how-it-works/': 'Event planning, Event decor booking, Catering quote, Party decor planning, Nuneaton',
  '/reviews/': 'Olseda Events reviews, Event caterer reviews, Party decor feedback',
  '/faq/': 'Event decor FAQ, Event catering questions, Party caterer UK, Hire Chiavari chairs Nuneaton',
  '/book-your-event/': 'Book event caterer, Hire party decor, Event catering quote, Party decorator Nuneaton'
};

const faqQuestions = [
  ['Do you provide services across the UK?', 'Yes. Include your venue or postcode so we can discuss the practical details for your event.'],
  ['Can I book more than one service?', "Yes. You can enquire about decoration, private catering, drinks services, kids' experiences and event rentals together or individually."],
  ['What information should I include?', 'Share your event type, preferred date, location, expected guest count and the services you are considering.']
];
const fullFaqQuestions = [
  ...faqQuestions,
  ['Can I call instead of using the form?', `Yes. Call <a class="underline" href="tel:${phoneHref}">${phoneDisplay}</a> to discuss your enquiry.`]
];

const nav = [
  ['Home', '/'], ['Services', '/services/'], ['About', '/about/'], ['Contact', '/book-your-event/']
];

const esc = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

function header(path) {
  const links = nav.map(([label, href]) => {
    const active = href === '/' ? path === '/' : path.startsWith(href);
    return `<a href="${href}"${active ? ' aria-current="page"' : ''} class="py-3 text-base font-semibold tracking-[0.02em] transition hover:text-gold-dark ${active ? 'text-gold-dark font-bold' : 'text-ink'}">${label}</a>`;
  }).join('');
  return `
  <a href="#main-content" class="sr-only z-[100] bg-black px-4 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
  <header class="site-header relative z-50 bg-white">
    <div class="shell grid min-h-[88px] lg:grid-cols-[210px_1fr_auto] items-center gap-10 max-lg:min-h-[72px] max-lg:grid-cols-[165px_1fr]">
      <a href="/" aria-label="Olseda Events home"><img class="site-logo" src="/assets/images/${siteLogo}" width="780" height="398" alt="EventsbyOlseda wearing a Christmas cap"></a>
      <nav aria-label="Primary navigation" class="flex items-center justify-center gap-7 max-lg:hidden">${links}</nav>
      <a href="/book-your-event/" class="button-primary min-w-36 max-lg:hidden">Plan your event</a>
      <button data-menu-button type="button" class="menu-toggle ml-auto grid size-11 place-items-center lg:hidden" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu">
        <span class="menu-toggle-lines" aria-hidden="true"><span></span><span></span><span></span></span>
      </button>
    </div>
    <div id="mobile-menu" data-mobile-menu hidden class="fixed inset-x-0 top-[73px] h-[calc(100dvh-73px)] bg-white px-6 py-8 lg:hidden">
      <nav aria-label="Mobile navigation" class="grid">${links}</nav>
      <a href="/book-your-event/" class="button-primary mt-8 w-full">Plan your event</a>
      <a href="tel:${phoneHref}" class="button-secondary mt-3 w-full">Call ${phoneDisplay}</a>
    </div>
  </header>`;
}

function footer() {
  const instagramIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`;
  const tiktokIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.51a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.18z"/></svg>`;
  return `
  <footer class="site-footer">
    <div class="shell">
      <div class="footer-grid">
        <div class="footer-brand"><a class="footer-logo" href="/" aria-label="Olseda Events home"><img class="site-logo" src="/assets/images/${siteLogo}" width="780" height="398" alt="EventsbyOlseda wearing a Christmas cap"></a><p class="footer-seasonal">Season’s greetings from Olseda Events.</p><p>Event styling, private catering and celebration details in Nuneaton and across the UK.</p></div>
        <nav class="footer-group" aria-labelledby="footer-services-title"><h2 id="footer-services-title">Our services</h2>${serviceCatalog.map(service => `<a href="${service.path}">${service.name}</a>`).join('')}</nav>
        <nav class="footer-group" aria-labelledby="footer-explore-title"><h2 id="footer-explore-title">Explore</h2><a href="/">Home</a><a href="/about/">About</a><a href="/how-it-works/">How it works</a><a href="/reviews/">Reviews</a><a href="/faq/">FAQs</a></nav>
        <div class="footer-group footer-contact"><h2>Get in touch</h2><a href="tel:${phoneHref}">${phoneDisplay}</a><a href="mailto:${email}">${email}</a><a class="footer-booking" href="/book-your-event/">Plan your event <span aria-hidden="true">↗</span></a><div class="footer-socials"><a href="${instagram}" target="_blank" rel="noopener noreferrer" aria-label="Follow on Instagram">${instagramIcon}<span>Instagram</span></a><a href="${tiktok}" target="_blank" rel="noopener noreferrer" aria-label="Follow on TikTok">${tiktokIcon}<span>TikTok</span></a></div></div>
      </div>
      <div class="footer-bottom"><span>© ${new Date().getUTCFullYear()} Olseda Events. All rights reserved.</span><a href="/privacy-policy/">Privacy notice</a></div>
    </div>
  </footer>`;
}

const fullPageTitle = (title) => `${title} | ${siteName}`;
const absoluteImage = (path) => `${domain}/assets/images/${path}`;
const stripHtml = (value) => String(value).replace(/<[^>]+>/g, '');

function ogImageFor(path) {
  const [file, alt] = ogImageMap[path] || ogImageMap['/'];
  return { url: absoluteImage(`og/${file}`), width: 1200, height: 630, alt };
}

function breadcrumbsFor(path) {
  const label = pageLabels[path];
  if (!label) return [];
  const home = { name: 'Home', href: '/' };
  if (path === '/services/') return [home, { name: 'Services', href: '/services/' }];
  if (path.startsWith('/services/')) return [home, { name: 'Services', href: '/services/' }, { name: label, href: path }];
  return [home, { name: label, href: path }];
}

function breadcrumbsHtml(path) {
  const crumbs = breadcrumbsFor(path);
  if (!crumbs.length) return '';
  const items = crumbs.map((crumb, index) => {
    const last = index === crumbs.length - 1;
    return `<li class="flex items-center gap-2">${index ? '<span aria-hidden="true" class="text-muted">/</span>' : ''}${last ? `<span aria-current="page" class="text-ink">${esc(crumb.name)}</span>` : `<a class="hover:text-gold-dark" href="${crumb.href}">${esc(crumb.name)}</a>`}</li>`;
  }).join('');
  return `<nav class="bg-white" aria-label="Breadcrumb"><div class="shell"><ol class="flex flex-wrap items-center gap-x-2 gap-y-1 py-3 text-sm font-bold text-muted">${items}</ol></div></nav>`;
}

const businessNode = {
  '@type': 'ProfessionalService',
  additionalType: 'https://schema.org/CateringService',
  '@id': businessId,
  name: siteName,
  alternateName,
  url: `${domain}/`,
  description: 'Nuneaton event caterer and party decor specialist providing event decor, party catering, wedding decor, birthday decor, drinks services, event rentals and kids\' experiences for celebrations across the UK.',
  logo: { '@type': 'ImageObject', url: absoluteImage(siteLogo), width: 780, height: 398 },
  image: absoluteImage('og/og-home.jpg'),
  telephone: phoneDisplay,
  email,
  slogan: 'Beautiful moments, thoughtfully created.',
  address: businessAddress,
  areaServed: serviceArea,
  sameAs: [instagram, tiktok],
  knowsAbout: [...serviceCatalog.map((service) => service.name), 'Party Decor', 'Event Decor', 'Event Caterer', 'Party Caterer', 'Event Catering', 'Party Catering', 'Wedding Decor', 'Birthday Decor'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Event services',
    itemListElement: serviceCatalog.map((service, index) => ({
      '@type': 'Offer',
      position: index + 1,
      itemOffered: { '@type': 'Service', name: service.name, url: `${domain}${service.path}` }
    }))
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: phoneDisplay,
    email,
    contactType: 'customer service',
    areaServed: 'GB',
    availableLanguage: 'English'
  }
};

const websiteNode = {
  '@type': 'WebSite',
  '@id': websiteId,
  url: `${domain}/`,
  name: siteName,
  alternateName,
  inLanguage: 'en-GB',
  publisher: { '@id': businessId }
};

function structuredData({ path, title, description, canonical }) {
  const fullTitle = fullPageTitle(title);
  const og = ogImageFor(path);
  const crumbs = breadcrumbsFor(path);
  const pageType = path === '/about/' ? 'AboutPage'
    : path === '/book-your-event/' ? 'ContactPage'
      : path === '/faq/' ? 'FAQPage'
        : path === '/services/' || path === '/reviews/' ? 'CollectionPage'
          : 'WebPage';
  const webPage = {
    '@type': pageType,
    '@id': `${canonical}#webpage`,
    url: canonical,
    name: fullTitle,
    description,
    inLanguage: 'en-GB',
    isPartOf: { '@id': websiteId },
    about: { '@id': businessId },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: og.url,
      width: og.width,
      height: og.height,
      caption: og.alt
    }
  };

  if (crumbs.length) webPage.breadcrumb = { '@id': `${canonical}#breadcrumb` };
  if (path === '/faq/') {
    webPage.mainEntity = fullFaqQuestions.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: stripHtml(answer) }
    }));
  }
  if (path === '/services/') {
    webPage.hasPart = serviceCatalog.map((service) => ({
      '@type': 'WebPage',
      name: `${service.name} Services`,
      url: `${domain}${service.path}`
    }));
  }

  const graph = [businessNode, websiteNode, webPage];
  const service = serviceCatalog.find((item) => item.path === path);
  if (service) {
    webPage.mainEntity = { '@id': `${canonical}#service` };
    graph.push({
      '@type': 'Service',
      '@id': `${canonical}#service`,
      name: service.name,
      serviceType: service.name,
      description,
      url: canonical,
      provider: { '@id': businessId },
      areaServed: serviceArea,
      image: heroImages[path] ? absoluteImage(heroImages[path][0]) : og.url
    });
  }
  if (crumbs.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${canonical}#breadcrumb`,
      itemListElement: crumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: `${domain}${crumb.href}`
      }))
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

function page({ path, title, description, body, robots = defaultRobots, schema = true }) {
  const canonical = `${domain}${path}`;
  const fullTitle = fullPageTitle(title);
  const og = ogImageFor(path);
  const heroImage = path === '/' ? null : heroImages[path]?.[0];
  const preloadImage = heroImage ? `<link rel="preload" as="image" href="/assets/images/${heroImage}" fetchpriority="high">` : '';
  const jsonLd = schema ? `<script type="application/ld+json">${JSON.stringify(structuredData({ path, title, description, canonical }))}</script>` : '';
  const keywords = pageKeywords[path] || 'Party decor, Event decor, Event caterer, Olseda Events';
  return `<!doctype html>
<html lang="en-GB"><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(fullTitle)}</title><meta name="description" content="${esc(description)}"><meta name="keywords" content="${esc(keywords)}"><meta name="robots" content="${robots}">
  <meta name="author" content="${siteName}"><meta name="theme-color" content="#101010">
  <link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="en-GB" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${canonical}">
  <link rel="icon" href="/assets/images/${siteLogo}" type="image/svg+xml">
  <meta property="og:type" content="website"><meta property="og:locale" content="en_GB"><meta property="og:site_name" content="${siteName}"><meta property="og:title" content="${esc(fullTitle)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${og.url}"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="${og.width}"><meta property="og:image:height" content="${og.height}"><meta property="og:image:alt" content="${esc(og.alt)}">
  <meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(fullTitle)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${og.url}"><meta name="twitter:image:alt" content="${esc(og.alt)}">
  <link rel="preload" href="/assets/fonts/cormorant-garamond-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/assets/fonts/free-sans-bold.ttf" as="font" type="font/ttf" crossorigin>${preloadImage}<link rel="stylesheet" href="/assets/css/lenis.css?v=${assetVersion}"><link rel="stylesheet" href="/assets/css/site.css?v=${assetVersion}">
  ${jsonLd}
</head><body data-page="${path}">
${header(path)}

<main id="main-content">${breadcrumbsHtml(path)}${body}</main>
${footer()}

<script src="/assets/js/lenis.min.js?v=${assetVersion}" defer></script>
<script src="/assets/js/site.js?v=${assetVersion}" defer></script>
</body></html>`;
}

const pageHero = (kicker, title, intro) => {
  const isCatering = /catering/i.test(kicker);
  const isDrinks = /drinks/i.test(kicker);
  const isRentals = /rental|hire/i.test(kicker);
  const isDecoration = /decoration/i.test(kicker);
  const image = isCatering ? 'private-catering-hero-v2.webp' : isDrinks ? 'drinks/birthday-cocktail-hero.webp' : isRentals ? 'rentals/reception-table-setting.webp' : isDecoration ? 'event-decoration/emerald-green-wedding-arch.webp' : /kid/i.test(kicker) ? 'kids-experiences.webp' : /about|review/i.test(kicker) ? 'about-olseda.webp' : 'hero-table-wide.webp';
  const imageAlt = isCatering ? 'A beautifully presented private catering table with Nigerian dishes, pastries and individual meals' : isDrinks ? 'A festive cocktail table with citrus drinks, bottles, flowers and a mirrored disco ball' : isRentals ? 'Rows of round tables dressed in white linen with gold Chiavari chairs in a reception room' : isDecoration ? 'An emerald green and gold wedding ceremony setup with a floral arch, draped table and gold chairs' : 'Olseda Events celebration detail';
  const [imageWidth, imageHeight] = isCatering ? [2000, 1292] : isDrinks ? [736, 1104] : isRentals ? [736, 1104] : isDecoration ? [736, 1104] : [1672, 941];
  if (['Privacy', 'About Us', 'How it works', 'Frequently asked questions', 'Client feedback'].includes(kicker)) {
    const extra = kicker === 'Frequently asked questions' ? '<a class="button-primary" href="/book-your-event/">Ask about your event ↗</a>' : kicker === 'Client feedback' ? `<a class="button-primary" href="${googleReviews}" target="_blank" rel="noopener noreferrer">Read Google reviews ↗</a>` : '';
    return `<section class="editorial-halftone editorial-intro"><div class="shell"><h1>${title}</h1><div class="editorial-intro-aside"><p>${intro}</p>${extra}</div></div></section>`;
  }
  return `<section class="editorial-halftone page-hero page-hero-image"><div class="page-hero-copy" data-reveal><h1>${title}</h1><p>${intro}</p><a class="text-link mt-7" href="${kicker === 'Start your enquiry' ? '#enquire' : '/book-your-event/'}">Start an enquiry</a></div><figure class="page-hero-media" data-reveal><img src="/assets/images/${image}" alt="${imageAlt}" width="${imageWidth}" height="${imageHeight}" fetchpriority="high"></figure></section>`;
};

const serviceCards = () => `<div class="service-list">
  ${serviceCard('01', 'event-decoration/white-green-table-styling.webp', 'A white and green wedding table styled with a tall floral centrepiece and gold details', 'Event Decoration', 'Creative, customised styling that brings your occasion to life.', '/services/event-decoration/')}
  ${serviceCard('02', 'private-catering-hero-v2.webp', 'A beautifully presented private catering table with Nigerian dishes, pastries and individual meals', 'Private Catering', 'Personalised food service planned around your guests and event.', '/services/private-catering/')}
  ${serviceCard('03', 'drinks/garden-drinks-table.webp', 'A colourful outdoor drinks table with fruit-infused refreshments ready for guests', 'Drinks Services', 'Refreshments and drink arrangements to complement the occasion.', '/services/drinks-services/')}
  ${serviceCard('04', 'kids/blue-bow-gift-bags.webp', "Children's activity gift bags finished with royal-blue bows", "Kids' Experiences", "Engaging details created to make children's celebrations feel special.", '/services/kids-experiences/')}
  ${serviceCard('05', 'rentals/gold-chiavari-table-setting.webp', 'A round table dressed in white linen surrounded by gold Chiavari chairs', 'Event Rentals', 'Chairs, tables and practical event hire to complete your setup.', '/services/rentals/')}
</div>`;

function serviceCard(number, image, alt, title, copy, href) {
  return `<article class="service-card" data-reveal><div class="service-card-image"><img src="/assets/images/${image}" alt="${alt}" width="900" height="700" loading="lazy"></div><div class="service-card-content"><h3>${title}</h3><p>${copy}</p><a class="text-link" href="${href}">Explore service <span aria-hidden="true">↗</span></a></div></article>`;
}

function relatedServices(path) {
  const others = serviceCatalog.filter((service) => service.path !== path);
  return `<section class="section related-services" aria-labelledby="related-services-title"><div class="shell"><div class="grid items-end gap-6 md:grid-cols-[0.8fr_1.2fr] md:gap-16"><div><h2 id="related-services-title" class="section-title mt-4">More ways we can help.</h2></div></div><div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">${others.map((service) => `<a class="group grid content-between gap-8 bg-white p-6 transition hover:bg-soft" href="${service.path}"><span class="font-display text-2xl leading-tight group-hover:text-gold-dark">${service.name}</span><span class="grid gap-3"><span class="text-sm leading-6 text-muted">${service.blurb}</span><span aria-hidden="true">↗</span></span></a>`).join('')}</div></div></section>`;
}

const processIllustrations = [
  `<path d="M48 118h264v172H48z M48 122l132 100 132-100 M48 290l98-93 M312 290l-98-93"/><path d="M96 154V62h168v92 M119 85h90 M119 103h120"/><path d="M245 242c12-38 31-65 58-88 M270 191c-18-5-25-17-22-33 17 0 28 11 22 33Z M284 172c1-19 11-28 28-26-1 17-10 27-28 26Z M255 220c-18-2-27-12-27-28 18-2 29 8 27 28Z"/><circle cx="180" cy="215" r="17"/><path d="m173 214 5 5 10-12"/>`,
  `<path d="M38 83c56-23 103-22 142 4 39-26 86-27 142-4v205c-55-22-102-21-142 5-40-26-87-27-142-5Z M180 87v206 M50 299c47-13 88-9 130 11 42-20 83-24 130-11"/><path d="M67 112c30-8 57-7 83 5 M67 136c30-8 57-7 83 5 M67 160c30-8 57-7 83 5 M212 119h79v65h-79z M211 208h76 M211 229h57 M67 223h83"/><path d="M115 269 249 40l20 12-134 229-26 16Z M243 51l20 12"/>`,
  `<rect x="57" y="67" width="247" height="234" rx="8"/><path d="M57 119h247 M112 46v44 M249 46v44 M83 146h24 M143 146h24 M203 146h24 M263 146h14 M83 184h24 M143 184h24 M83 222h24 M143 222h24 M83 260h24 M143 260h24"/><circle cx="248" cy="239" r="57"/><path d="m219 239 21 21 38-43"/>`,
  `<ellipse cx="181" cy="251" rx="139" ry="35"/><path d="M42 251v24c0 19 62 35 139 35s139-16 139-35v-24 M91 295l-10 42 M271 295l10 42 M160 221l7-75h28l7 75"/><path d="M180 151V85 M180 125c-36 0-50-21-43-44 24 0 44 17 43 44Z M182 111c3-32 23-46 45-38 0 24-18 41-45 38Z M179 87c-22-12-26-33-12-49 20 9 27 28 12 49Z"/><ellipse cx="181" cy="224" rx="22" ry="6"/><path d="M84 158h37l-4 30c-3 18-26 18-29 0Z M102 201v36 M87 237h30 M239 158h37l-4 30c-3 18-26 18-29 0Z M258 201v36 M243 237h30"/><ellipse cx="113" cy="262" rx="31" ry="9"/><ellipse cx="249" cy="262" rx="31" ry="9"/>`
];

const processSection = () => `<section class="section process-section" data-process-section>
  <div class="shell">
    <div class="process-heading"><h2 class="section-title">From first idea to final detail.</h2><p>Here’s how your celebration comes together.</p></div>
    <ol class="process-stack">
      ${[
        ['Tell us your vision', 'Share the occasion, date, location, guest count and services you have in mind.', 'brief'],
        ['Receive a tailored proposal', 'The details take shape around your occasion, with a proposal for the services you need.', 'proposal'],
        ['Confirm the details', 'Agree the practical arrangements and final touches before your event is confirmed.', 'confirm'],
        ['We create, you celebrate', 'Our team brings the agreed experience together, ready for you and your guests.', 'celebrate']
      ].map(([title, copy, tone], index) => `<li class="process-card-wrap" style="--card-index:${index}"><article class="process-card process-card--${tone}"><div class="process-card-copy"><h3>${title}</h3><p>${copy}</p>${index === 3 ? '<a class="process-card-link" href="/book-your-event/">Plan your event <span aria-hidden="true">↗</span></a>' : ''}</div><svg class="process-imprint" viewBox="0 0 360 360" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${processIllustrations[index]}</svg></article></li>`).join('')}
    </ol>
  </div>
</section>`;

const faqSection = (full = false) => {
  const questions = full ? fullFaqQuestions : faqQuestions;
  return `<section class="section faq-section ${full ? 'faq-section-full' : ''}"><div class="shell grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">${full ? '' : '<div><h2 class="section-title mt-3">A few useful answers.</h2></div>'}<div>${questions.map(([q,a]) => `<details class="group py-5"><summary class="flex cursor-pointer list-none items-center justify-between gap-5 font-bold">${q}<span class="text-xl font-normal group-open:rotate-45">+</span></summary><p class="max-w-2xl pt-4 text-sm leading-7 text-muted">${a}</p></details>`).join('')}${full ? '' : '<a class="text-link my-6" href="/faq/">View all FAQs</a>'}</div></div></section>`;
};

function enquirySection({ full = false, booking = false } = {}) {
  const heading = booking ? 'h1' : 'h2';
  return `<section id="enquire" class="section editorial-halftone enquiry-section ${full ? '' : 'enquiry-compact'}"><div class="shell grid gap-12 lg:grid-cols-[0.62fr_1.38fr] lg:gap-16">
    <div class="lg:pt-4"><${heading} class="section-title mt-4 max-w-[13ch]">Tell us about your event.</${heading}><p class="mt-6 max-w-sm text-sm leading-7 text-muted">Share your date, venue and guest count.</p>${full ? `<div class="mt-8 grid gap-3 text-sm"><a class="text-link" href="tel:${phoneHref}">Call ${phoneDisplay}</a><a class="text-link" href="mailto:${email}">${email}</a></div>` : ''}</div>
    ${full ? enquiryForm() : `<div class="enquiry-compact-actions"><a class="button-primary" href="/book-your-event/">Plan your event ↗</a><a class="text-link" href="tel:${phoneHref}">Call ${phoneDisplay}</a></div>`}
  </div></section>`;
}

function enquiryForm() {
  return `<form data-enquiry-form data-endpoint="" class="event-wizard bg-white text-ink" action="mailto:${email}" method="post" enctype="text/plain">
    <div class="wizard-progress" data-wizard-progress hidden>
      <p data-step-status role="status" aria-live="polite">Step 1 of 4</p>
      <progress data-wizard-meter max="4" value="1" aria-label="Enquiry progress">Step 1 of 4</progress>
    </div>
    <fieldset data-wizard-step="0" class="wizard-panel">
      <legend>What are you planning?</legend><p class="wizard-hint">Start with what you know. The date and guest count can be confirmed later.</p>
      <div class="grid gap-5 sm:grid-cols-2">
        <div class="field sm:col-span-2"><label for="event_type">Event type *</label><select id="event_type" name="event_type" required><option value="">Choose your occasion</option><option>Wedding</option><option>Birthday</option><option>Private celebration</option><option>Corporate event</option><option>Children's celebration</option><option>Other</option></select></div>
        <div class="field"><label for="event_date">Preferred date</label><input id="event_date" name="event_date" type="date"></div>
        <div class="field"><label for="guest_count">Estimated guest count</label><input id="guest_count" name="guest_count" type="number" min="1" inputmode="numeric" placeholder="For example, 80"></div>
        <div class="field sm:col-span-2"><label for="venue_or_postcode">Venue or postcode *</label><input id="venue_or_postcode" name="venue_or_postcode" placeholder="Venue name or postcode" required></div>
      </div>
    </fieldset>
    <fieldset data-wizard-step="1" class="wizard-panel">
      <legend>Which details can we take care of?</legend><p class="wizard-hint">Choose one service or bring a few together.</p>
      <fieldset class="wizard-services"><legend class="fieldset-label">Services you’re interested in *</legend><div class="grid gap-3 sm:grid-cols-2">${['Event decoration','Private catering','Drinks services',"Kids' experiences",'Event rentals (chairs & tables)'].map(item => `<label class="service-choice"><input type="checkbox" name="services" value="${item}" aria-describedby="services-error"><span>${item}</span></label>`).join('')}</div><p id="services-error" class="field-error" aria-live="polite"></p></fieldset>
      <div class="field mt-6"><label for="event_details">What do you have in mind? *</label><textarea id="event_details" name="event_details" placeholder="Your ideas, colours, dietary needs or anything else to consider" required></textarea></div>
      <div class="field mt-6"><label for="budget">Estimated budget <span class="field-optional">(optional)</span></label><input id="budget" name="budget" placeholder="For example, around £5,000"></div>
    </fieldset>
    <fieldset data-wizard-step="2" class="wizard-panel">
      <legend>How can we reach you?</legend><p class="wizard-hint">These details are used to respond to your enquiry.</p>
      <div class="grid gap-5">
        <div class="field"><label for="full_name">Full name *</label><input id="full_name" name="full_name" autocomplete="name" required></div>
        <div class="field"><label for="email">Email address *</label><input id="email" name="email" type="email" autocomplete="email" inputmode="email" required></div>
        <div class="field"><label for="phone">Phone number *</label><input id="phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required></div>
      </div>
    </fieldset>
    <fieldset data-wizard-step="3" class="wizard-panel">
      <legend>Check your enquiry.</legend><p class="wizard-hint">Take a moment to check the details before sending.</p>
      <div class="wizard-review" data-wizard-review></div>
      <label class="wizard-consent"><input id="privacy_consent" type="checkbox" name="privacy_consent" required><span>I agree that Olseda Events may use these details to respond to my enquiry. Read the <a class="underline" href="/privacy-policy/">privacy notice</a>.</span></label>
    </fieldset>
    <div data-form-status class="form-status" role="status" aria-live="polite" tabindex="-1"></div>
    <div class="wizard-actions">
      <button class="wizard-back" type="button" data-wizard-back hidden>← Back</button>
      <button class="button-primary" type="button" data-wizard-next hidden>Continue <span aria-hidden="true">→</span></button>
      <button class="button-primary" type="submit">Send my enquiry</button>
    </div>
    <p class="wizard-delivery-note">Sending opens your email app with your enquiry ready to send.</p>
  </form>`;
}

const privateCateringImages = [
  ['celebration-feast.webp', 'A generous celebration feast with rice, seafood, meats, plantain and puff-puff', 1800, 2400, 'portrait'],
  ['savoury-pastries.webp', 'Freshly baked golden savoury pastries arranged on serving platters', 1600, 906, 'wide'],
  ['event-meal-trays.webp', 'Individual event meal trays filled with rice, plantain and meat', 1274, 1234, 'square'],
  ['curry-platter.webp', 'Richly seasoned curry served in a white sharing dish', 1560, 1008, 'landscape'],
  ['celebration-hamper.webp', 'A complete catered celebration hamper with hot food, fruit, pastries and drinks', 1800, 2400, 'portrait'],
  ['assorted-meats.webp', 'A vibrant platter of assorted meats and greens', 1312, 1402, 'portrait-short'],
  ['stewed-speciality.webp', 'A freshly prepared traditional speciality with greens and a rich sauce', 1328, 1184, 'square'],
  ['grilled-skewers.webp', 'Grilled meat and pepper skewers prepared for an event', 941, 1672, 'portrait-short'],
  ['gold-chafing-dish-feast.webp', 'Golden chafing dishes filled with grilled chicken, rice and celebration dishes', 1472, 1840, 'landscape'],
];

function privateCateringGallery() {
  const items = privateCateringImages.map(([src, alt, width, height, shape], index) => `
    <button class="catering-gallery-item catering-gallery-item--${shape}" type="button" data-gallery-item data-gallery-index="${index}" aria-label="View image ${index + 1} of ${privateCateringImages.length}: ${alt}">
      <img src="/assets/images/private-catering/${src}" alt="${alt}" width="${width}" height="${height}" loading="lazy" decoding="async">
      <span aria-hidden="true">View</span>
    </button>`).join('');

  return `<section class="section bg-soft" aria-labelledby="catering-gallery-title">
    <div class="shell">
      <div class="section-heading mb-10 md:mb-14">
        <div><h2 id="catering-gallery-title" class="section-title mt-4">Made to be shared.</h2></div>
        <p class="max-w-2xl leading-8 text-muted">A closer look at generous celebration trays, individual event meals, savoury bites and freshly prepared favourites from recent catering work.</p>
      </div>
      <div class="catering-gallery" data-gallery>${items}</div>
    </div>
    <dialog class="gallery-lightbox" data-gallery-dialog aria-label="Private catering gallery">
      <div class="gallery-lightbox-frame">
        <button class="gallery-lightbox-close" type="button" data-gallery-close aria-label="Close gallery">×</button>
        <button class="gallery-lightbox-nav gallery-lightbox-prev" type="button" data-gallery-prev aria-label="Previous image">←</button>
        <figure><img data-gallery-image src="" alt=""><figcaption data-gallery-caption></figcaption></figure>
        <button class="gallery-lightbox-nav gallery-lightbox-next" type="button" data-gallery-next aria-label="Next image">→</button>
      </div>
    </dialog>
  </section>`;
}

const drinksImages = [
  ['garden-drinks-table.webp', 'A garden drinks table with citrus, berry and mint refreshments', 1228, 1571, 'portrait'],
  ['fruit-garnished-mocktails.webp', 'Colourful fruit-garnished mocktails arranged for service', 1206, 1304, 'wide'],
  ['floral-citrus-display.webp', 'Pink citrus drinks framed by vivid event flowers', 958, 1642, 'portrait'],
  ['colourful-mocktail-station.webp', 'Rows of colourful mocktails with strawberry, lemon and herb garnishes', 941, 1672, 'portrait-short'],
  ['outdoor-mocktail-bar.webp', 'An outdoor mocktail bar with flowers, fruit and layered drinks', 941, 1672, 'portrait'],
  ['strawberry-sunrise.webp', 'Strawberry-garnished sunrise drinks in champagne flutes', 731, 1080, 'portrait-short'],
  ['autumn-drinks-display.webp', 'An autumn-inspired drinks display with fruit and floral styling', 720, 1280, 'portrait'],
  ['bow-champagne-glasses.webp', 'Celebration glasses finished with elegant black bows', 736, 1104, 'square'],
  ['champagne-tower.webp', 'A formal champagne display arranged around white flowers', 736, 1104, 'portrait'],
  ['raspberry-fizz.webp', 'Raspberry fizz glasses on an elegant candlelit table', 736, 1308, 'portrait-short'],
  ['pink-celebration-drinks.webp', 'Pink celebration drinks with sugared rims and raspberries', 736, 1308, 'portrait-short'],
];

function drinksGallery() {
  const items = drinksImages.map(([src, alt, width, height, shape], index) => `
    <button class="catering-gallery-item catering-gallery-item--${shape}" type="button" data-gallery-item data-gallery-index="${index}" aria-label="View image ${index + 1} of ${drinksImages.length}: ${alt}">
      <img src="/assets/images/drinks/${src}" alt="${alt}" width="${width}" height="${height}" loading="lazy" decoding="async">
      <span aria-hidden="true">View</span>
    </button>`).join('');

  return `<section class="section bg-soft" aria-labelledby="drinks-gallery-title">
    <div class="shell">
      <div class="section-heading mb-10 md:mb-14">
        <div><h2 id="drinks-gallery-title" class="section-title mt-4">Refreshments, beautifully presented.</h2></div>
        <p class="max-w-2xl leading-8 text-muted">From colourful mocktail stations to elegant welcome drinks, every arrangement is styled to complement the occasion and delight your guests.</p>
      </div>
      <div class="catering-gallery" data-gallery>${items}</div>
    </div>
    <dialog class="gallery-lightbox" data-gallery-dialog aria-label="Drinks services gallery">
      <div class="gallery-lightbox-frame">
        <button class="gallery-lightbox-close" type="button" data-gallery-close aria-label="Close gallery">×</button>
        <button class="gallery-lightbox-nav gallery-lightbox-prev" type="button" data-gallery-prev aria-label="Previous image">←</button>
        <figure><img data-gallery-image src="" alt=""><figcaption data-gallery-caption></figcaption></figure>
        <button class="gallery-lightbox-nav gallery-lightbox-next" type="button" data-gallery-next aria-label="Next image">→</button>
      </div>
    </dialog>
  </section>`;
}

const kidsImages = [
  ['creative-activity-bags.webp', 'Creative activity sets arranged in individual party bags', 736, 1308, 'portrait'],
  ['chocolate-hampers.webp', "Colourful chocolate hampers prepared for a children's celebration", 941, 1672, 'wide'],
  ['blue-bow-gift-bags.webp', "Children's activity gift bags finished with royal-blue bows", 736, 981, 'portrait-short'],
  ['pastel-party-favours.webp', 'Pastel ribbon party favours filled with treats and small gifts', 736, 981, 'portrait'],
  ['teacher-gift-bags.webp', 'Blue and natural gift bags with creative learning activities', 736, 981, 'portrait-short'],
  ['storybook-party-bags.webp', 'Storybook party bags with personalised thank-you tags', 720, 960, 'wide'],
  ['woven-snack-baskets.webp', 'Woven celebration baskets filled with snacks and treats', 941, 1672, 'portrait'],
  ['colourful-activity-boxes.webp', 'Colourful activity boxes packed with toys and snacks', 736, 981, 'square'],
  ['biscuit-gift-bags.webp', 'Rows of biscuit gift bags prepared for young guests', 736, 981, 'portrait-short'],
  ['blue-snack-bags.webp', 'Blue and white snack bags arranged for a party', 736, 920, 'portrait'],
  ['yellow-celebration-bags.webp', 'Yellow celebration bags filled with family treats', 941, 1672, 'landscape'],
  ['eid-celebration-bags.webp', "Bright Eid gift bags prepared for children's celebrations", 941, 1672, 'portrait-short'],
];

function kidsGallery() {
  const items = kidsImages.map(([src, alt, width, height, shape], index) => `
    <button class="catering-gallery-item catering-gallery-item--${shape}" type="button" data-gallery-item data-gallery-index="${index}" aria-label="View image ${index + 1} of ${kidsImages.length}: ${alt}">
      <img src="/assets/images/kids/${src}" alt="${alt}" width="${width}" height="${height}" loading="lazy" decoding="async">
      <span aria-hidden="true">View</span>
    </button>`).join('');

  return `<section class="section bg-soft" aria-labelledby="kids-gallery-title">
    <div class="shell">
      <div class="section-heading mb-10 md:mb-14">
        <div><h2 id="kids-gallery-title" class="section-title mt-4">Treats made for young guests.</h2></div>
        <p class="max-w-2xl leading-8 text-muted">From colourful activity bags to celebration hampers and thoughtful take-home treats, every detail can be shaped around the children and the occasion.</p>
      </div>
      <div class="catering-gallery" data-gallery>${items}</div>
    </div>
    <dialog class="gallery-lightbox" data-gallery-dialog aria-label="Kids' experiences gallery">
      <div class="gallery-lightbox-frame">
        <button class="gallery-lightbox-close" type="button" data-gallery-close aria-label="Close gallery">×</button>
        <button class="gallery-lightbox-nav gallery-lightbox-prev" type="button" data-gallery-prev aria-label="Previous image">←</button>
        <figure><img data-gallery-image src="" alt=""><figcaption data-gallery-caption></figcaption></figure>
        <button class="gallery-lightbox-nav gallery-lightbox-next" type="button" data-gallery-next aria-label="Next image">→</button>
      </div>
    </dialog>
  </section>`;
}

const eventDecorationImages = [
  ['emerald-green-wedding-arch.webp', 'An emerald green and gold wedding backdrop with a floral arch, draped table and gold chairs', 736, 1104, 'default'],
  ['white-green-table-styling.webp', 'A white and green wedding table with a tall floral centrepiece and gold place settings', 736, 884, 'default'],
  ['calla-lily-ballroom-styling.webp', 'A ballroom table styled with tall calla lilies, candlelight and gold-rimmed glassware', 736, 981, 'default'],
  ['ballroom-reception-styling.webp', 'A large ballroom reception with round and long tables, floral centrepieces and a decorated stage', 736, 1308, 'default'],
  ['purple-emerald-tablescape.webp', 'A round table styled in purple and emerald with gold chargers, candles and floral centrepieces', 736, 1102, 'default'],
  ['emerald-green-table-detail.webp', 'An emerald green and gold wedding table detail with green napkins, glassware and candles', 500, 750, 'default'],
  ['olive-gold-reception-styling.webp', 'Long banquet tables styled in olive green with gold chairs, floral runners and candlelight', 736, 1104, 'default'],
  ['black-gold-place-setting.webp', 'A black and gold place setting with a black napkin, gold charger and glassware', 1400, 1867, 'default'],
  ['green-gold-table-detail.webp', 'A green and gold table setting with gold plates, glassware and a floral runner', 736, 1104, 'default'],
  ['green-gold-reception-tables.webp', 'A green and gold wedding reception with long tables, chandeliers and floral centrepieces', 736, 1104, 'default'],
  ['black-gold-table-styling.webp', 'A long table styled with white linen, black runners, gold chargers and white tulips', 1400, 1867, 'wide'],
];

function eventDecorationGallery() {
  const items = eventDecorationImages.map(([src, alt, width, height, shape], index) => `
    <button class="catering-gallery-item catering-gallery-item--${shape}" type="button" data-gallery-item data-gallery-index="${index}" aria-label="View image ${index + 1} of ${eventDecorationImages.length}: ${alt}">
      <img src="/assets/images/event-decoration/${src}" alt="${alt}" width="${width}" height="${height}" loading="lazy" decoding="async">
      <span aria-hidden="true">View</span>
    </button>`).join('');

  return `<section class="section bg-soft" aria-labelledby="event-decoration-gallery-title">
    <div class="shell">
      <div class="section-heading mb-10 md:mb-14">
        <div><h2 id="event-decoration-gallery-title" class="section-title mt-4">From tablescapes to full-room styling.</h2></div>
        <p class="max-w-2xl leading-8 text-muted">A closer look at ceremony backdrops, tablescapes and the finishing details that bring an event together.</p>
      </div>
      <div class="catering-gallery" data-gallery>${items}</div>
    </div>
    <dialog class="gallery-lightbox" data-gallery-dialog aria-label="Event decoration gallery">
      <div class="gallery-lightbox-frame">
        <button class="gallery-lightbox-close" type="button" data-gallery-close aria-label="Close gallery">×</button>
        <button class="gallery-lightbox-nav gallery-lightbox-prev" type="button" data-gallery-prev aria-label="Previous image">←</button>
        <figure><img data-gallery-image src="" alt=""><figcaption data-gallery-caption></figcaption></figure>
        <button class="gallery-lightbox-nav gallery-lightbox-next" type="button" data-gallery-next aria-label="Next image">→</button>
      </div>
    </dialog>
  </section>`;
}

function rentalsOptions() {
  return `<section class="section bg-soft" aria-labelledby="rentals-options-title">
    <div class="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
      <div class="self-start">

        <h2 id="rentals-options-title" class="section-title mt-4 max-w-[14ch]">Rental options at a glance.</h2>
        <p class="mt-6 max-w-xl leading-8 text-muted">Choose adult or kids' Chiavari chairs, kids' party tables, or a bundle sized around your guest count. Delivery, setup and finishing touches can be discussed as part of your enquiry.</p>
        <div class="mt-10 grid gap-8 sm:grid-cols-2">
          <div>
            <h3 class="font-display text-2xl">Individual rentals</h3>
            <ul class="mt-4 grid gap-3 text-base">
              <li class="py-3">Adult Chiavari chair</li>
              <li class="py-3">Kids Chiavari chair</li>
              <li class="py-3">Kids party table <span class="text-muted">(seats 6–8)</span></li>
            </ul>
          </div>
          <div>
            <h3 class="font-display text-2xl">Bundle packages</h3>
            <ul class="mt-4 grid gap-3 text-base">
              <li class="py-3">Small event bundle <span class="block text-muted">2 tables + 12 chairs, up to 12 guests</span></li>
              <li class="py-3">Medium event bundle <span class="block text-muted">5 tables + 30 chairs, up to 30 guests</span></li>
              <li class="py-3">Kids event bundle <span class="block text-muted">Low-height tables + Chiavari chairs for children</span></li>
            </ul>
          </div>
        </div>
        <div class="mt-8 pt-6 text-sm leading-7 text-muted">
          <p>Delivery is available based on distance. Setup and breakdown services can be arranged, along with table linens, chair covers, catering and drink packages, and custom floral or decor details.</p>
          <p class="mt-3">More tables and chairs are available on request. Enquire for current availability and delivery details.</p>
        </div>
        <a class="button-primary mt-8" href="/book-your-event/">Enquire about rentals</a>
      </div>
      <figure class="self-start bg-white p-3 sm:p-4">
        <img class="w-full" src="/assets/images/rentals/rental-options.webp" alt="EventsbyOlseda chair and table rental flyer showing adult and kids Chiavari chairs, kids party tables, event bundles, delivery, setup and add-ons" width="1400" height="1875" loading="lazy" decoding="async">
        <figcaption class="mt-4 px-1 text-xs leading-6 text-muted">Adult and kids' Chiavari chairs, kids' party tables and event bundles, with delivery, setup and add-ons available on request.</figcaption>
      </figure>
    </div>
  </section>`;
}

const home = page({ path: '/', title: 'Event Decor, Party Catering & Hire in Nuneaton', description: "Party decor, event catering, drinks, rentals and kids' experiences from a trusted event caterer in Nuneaton and across the UK.", body: `
  <section class="editorial-halftone album-hero">
    <div class="shell">
      <h1 class="album-title">Beautiful events,<br><em>thoughtfully</em> created.</h1>
      <div class="album-intro"><p>Event styling, catering, drinks, rentals and kids’ experiences for celebrations across the UK.</p><div class="album-actions"><a class="button-primary" href="/book-your-event/">Plan your event <span aria-hidden="true">↗</span></a><a class="text-link" href="tel:${phoneHref}">Call ${phoneDisplay}</a></div></div>
      <a href="#services" class="album-explore">Find your celebration <span aria-hidden="true">↓</span></a>
    </div>
  </section>
  <section id="services" class="section services-overview"><div class="shell"><div class="section-heading mb-16"><div><h2 class="section-title mt-4 max-w-[13ch]">One team, every detail.</h2></div><p class="max-w-2xl leading-8 text-muted">Choose one service or bring several together for your celebration.</p></div>${serviceCards()}</div></section>
  <section class="section editorial-halftone celebration-album"><div class="shell"><div class="mb-12"><div><h2 class="section-title mt-4">Celebrations, beautifully considered.</h2></div></div><div class="grid gap-5 md:grid-cols-3">${[['event-decoration/black-gold-banquet-table.webp','Elegant table styling'],['private-catering/jollof-meal-trays.webp','Private event catering'],['kids-experiences.webp',"Kids' party experience"]].map(([img,cap]) => `<figure><img class="aspect-[4/3] w-full object-cover" src="/assets/images/${img}" alt="${cap}" width="700" height="800" loading="lazy"><figcaption class="mt-4 font-display text-xl">${cap}</figcaption></figure>`).join('')}</div></div></section>
  ${processSection()}
  <section class="client-feedback py-20 md:py-28"><div class="shell"><div><h2 class="section-title mt-4 max-w-[13ch]">Kind words, verified at source.</h2><p class="mt-6 max-w-md leading-8 text-muted">Read current customer feedback for EventsbyOlseda directly on Google.</p><a class="text-link mt-7" href="${googleReviews}" target="_blank" rel="noopener noreferrer">Read Google reviews</a></div></div></section>
  ${enquirySection({ full: true })}` });

const serviceData = {
  '/services/event-decoration/': ['Event decoration','Event decoration, designed around you.','Creative, customised event styling that brings your vision to life.','event-decoration/calla-lily-ballroom-styling.webp','A ballroom table styled with tall calla lilies, candlelight and gold place settings','Your setting','A considered look for the occasion.','Share your colour ideas and the atmosphere you want to create.',['Ceremony arches and backdrops','Tablescapes and floral centrepieces','Draping, candles and finishing details','Weddings, birthdays and corporate occasions'],'Discuss your event styling'],
  '/services/private-catering/': ['Private catering','Private catering, planned around your guests.','Personalised catering shaped around the event details you share with us.','private-catering/jollof-meal-trays.webp','Rows of individual meal trays filled with jollof rice and generous pieces of meat prepared for a private event','Your menu brief','Start with the practical details.','Include dietary requirements and how you would like food served in your enquiry.',['Private celebrations','Weddings and birthdays','Corporate events','Guest and dietary requirements discussed before confirmation'],'Discuss private catering'],
  '/services/drinks-services/': ['Drinks services','Drinks service, styled for the occasion.','Drink arrangements planned as part of your wider event experience.','drinks/whiskey-cocktail-display.webp','Miniature whiskey bottles and cigars presented in cut-glass tumblers for cocktail hour','Your event details','A tailored drinks conversation.','Discuss the refreshments you have in mind and how drinks service fits alongside your catering or styling.',['Private celebrations','Weddings and birthdays','Corporate occasions','Available alongside styling or catering enquiries'],'Discuss drinks services'],
  '/services/kids-experiences/': ["Kids' experiences","Kids' experiences, made memorable.","Fun, engaging experiences designed around the children and the occasion.",'kids/unique-party-bags.webp',"Colourful children's party bags filled with toys, sweets and creative treats",'Their celebration','Make the younger guests feel included.','Tell us the age group and any party details or guest treats you have in mind.',["Children's birthdays","Kids' experiences within family celebrations",'Party details and guest treats','Available with decoration or catering enquiries'],"Discuss a kids' experience"],
  '/services/rentals/': ['Event Rentals','Event rentals, ready for your celebration.','Practical chair and table hire to complete your event setup.','rentals/gold-chiavari-table-setting.webp','A round table dressed in white linen surrounded by gold Chiavari chairs','Your setup','Furniture planned around your guest list.','Share the chairs and tables you need to discuss availability and setup.',['Adult and kids Chiavari chair hire',"Kids' party tables (seats 6–8)",'Small, medium and kids event bundles','Table linens, chair covers, setup and decor add-ons'],'Discuss event rentals']
};

const serviceSeo = {
  '/services/event-decoration/': {
    title: 'Event Decor & Party Decoration in Nuneaton',
    description: 'Event decor and party decoration for weddings, birthdays and corporate events in Nuneaton and across the UK — wedding decor, birthday decor, tablescapes and arches.'
  },
  '/services/private-catering/': {
    title: 'Event Caterer & Party Catering in Nuneaton',
    description: 'Trusted event caterer for weddings, birthdays and celebrations in Nuneaton and across the UK — party catering with generous menus from Olseda Events.'
  },
  '/services/drinks-services/': {
    title: 'Party Drinks & Event Cocktail Services in Nuneaton',
    description: 'Party drinks and cocktail services for weddings, celebrations and corporate events in Nuneaton and across the UK, from welcome drinks to styled stations.'
  },
  '/services/kids-experiences/': {
    title: "Kids' Party Experiences in Nuneaton",
    description: "Thoughtful kids' party experiences, treats and activity details for children's celebrations in Nuneaton and across the UK, shaped around your event."
  },
  '/services/rentals/': {
    title: 'Event Rentals in Nuneaton: Chairs & Tables',
    description: "Event rentals in Nuneaton and across the UK, including adult and kids' Chiavari chairs, party tables, linens and furniture hire."
  }
};

const pages = new Map([['/', home]]);

pages.set('/services/', page({ path:'/services/', title:'Party Decor, Event Catering & Hire Services in Nuneaton', description:"Event decor, party catering, drinks, rentals and children's experiences from a professional event caterer in Nuneaton and across the UK.", body:`${pageHero('Services','One team, every detail.',"Bring decoration, food, drinks, rentals and children's experiences together, or choose the service your event needs most.")}<section class="section"><div class="shell">${serviceCards()}</div></section>${enquirySection()}` }));

for (const [path, data] of Object.entries(serviceData)) {
  const [kicker,title,intro,image,alt,subKicker,subTitle,copy,items,cta] = data;
  const seo = serviceSeo[path];
  const gallery = path === '/services/private-catering/' ? privateCateringGallery() : path === '/services/drinks-services/' ? drinksGallery() : path === '/services/kids-experiences/' ? kidsGallery() : path === '/services/event-decoration/' ? eventDecorationGallery() : '';
  const extra = path === '/services/rentals/' ? rentalsOptions() : '';
  pages.set(path, page({ path, title: seo.title, description: seo.description, body:`${pageHero(kicker,title,intro)}<section class="section story-section"><div class="shell grid items-center gap-10 lg:grid-cols-2 lg:gap-20"><figure class="h-[520px] overflow-hidden rounded-lg"><img class="h-full w-full object-cover" src="/assets/images/${image}" alt="${alt}" width="900" height="1100"></figure><div><h2 class="section-title mt-3">${subTitle}</h2><p class="mt-6 leading-8 text-muted">${copy}</p><ul class="mt-6 grid gap-3 text-base">${items.map(i=>`<li class="py-3">${i}</li>`).join('')}</ul><a class="button-primary mt-8" href="/book-your-event/">${cta}</a></div></div></section>${gallery}${extra}${relatedServices(path)}${enquirySection()}` }));
}

pages.set('/about/', page({ path:'/about/', title:'About Olseda Events — Event Decor & Party Caterer', description:'Meet Olseda Events, a Nuneaton event caterer and party decor specialist bringing event styling, private catering, drinks, rentals and kids\' experiences together for celebrations across the UK.', body:`${pageHero('About Us','Celebrations shaped with care.','We bring thoughtful planning, inviting spaces, furniture hire, refreshments and enjoyable experiences together for occasions across the UK.')}<section class="section story-section"><div class="shell grid items-center gap-10 lg:grid-cols-2 lg:gap-20"><figure class="h-[560px] overflow-hidden rounded-lg"><img class="h-full w-full object-cover" src="/assets/images/about-olseda.webp" alt="An Olseda event stylist arranging white floral decorations" width="900" height="1158"></figure><div><h2 class="section-title mt-3">Personal details. One coordinated experience.</h2><p class="mt-6 leading-8 text-muted">Olseda Events is a creative event and hospitality brand specialising in event decoration, drinks services, private catering, event rentals and kids' experiences.</p><p class="mt-4 leading-8 text-muted">From intimate gatherings and private parties to birthdays, weddings, corporate events and children's celebrations, every enquiry begins with the occasion you want to create.</p><a class="button-primary mt-8" href="/book-your-event/">Tell us about your event</a></div></div></section>` }));

pages.set('/how-it-works/', page({ path:'/how-it-works/', title:'How It Works', description:'See how Olseda Events works, from your first enquiry and tailored proposal to confirming the details and bringing your celebration to life.', body:`${pageHero('How it works','A clear path to your celebration.','Start with the details you know. We will use them to discuss the right services and next steps for your event.')}${processSection()}${enquirySection()}` }));
pages.set('/faq/', page({ path:'/faq/', title:'Frequently Asked Questions', description:'Answers about Olseda Events services, booking, locations, guest counts and the information to include in your event enquiry.', body:`${pageHero('Frequently asked questions','Questions before you enquire?','Find answers about services, locations and planning your event. Get in touch if you need more detail.')}${faqSection(true)}${enquirySection()}` }));
pages.set('/reviews/', page({ path:'/reviews/', title:'Customer Reviews', description:'Read verified customer feedback for EventsbyOlseda on Google and learn what clients say about their events and service.', body:`${pageHero('Client feedback','Feedback you can verify.','Visit the EventsbyOlseda Google profile to read current customer reviews at source.')}${enquirySection()}` }));
pages.set('/book-your-event/', page({ path:'/book-your-event/', title:'Book Your Event', description:'Contact Olseda Events, your Nuneaton event caterer and party decor specialist. Request a tailored proposal for event decor, catering, drinks, rentals or kids\' experiences.', body:`${enquirySection({ full: true, booking: true })}` }));
pages.set('/privacy-policy/', page({ path:'/privacy-policy/', title:'Privacy Notice', description:'Learn how Olseda Events collects, uses and retains the information you submit through website enquiries.', body:`${pageHero('Privacy','How we handle your information.','This notice explains how enquiry details are used when you contact Olseda Events.')}<section class="section privacy-content"><div class="shell max-w-4xl space-y-8 leading-8 text-muted"><div><h2 class="font-display text-2xl text-ink">Information you provide</h2><p class="mt-3">When you enquire, you may provide your name, email address, telephone number and details about your event. Olseda Events uses this information to respond to your request and discuss its services.</p></div><div><h2 class="font-display text-2xl text-ink">Sharing and retention</h2><p class="mt-3">Your information should only be shared with service providers needed to operate the website or respond to your enquiry. Enquiry details should be retained only as long as reasonably required for those purposes and applicable legal obligations.</p></div><div><h2 class="font-display text-2xl text-ink">Contact</h2><p class="mt-3">For questions about your information, email <a class="underline text-ink" href="mailto:${email}">${email}</a>.</p></div></div></section>` }));

const notFound = page({ path:'/404.html', title:'Page Not Found', description:'The requested page could not be found.', robots:'noindex, follow', schema:false, body:`<section class="section editorial-halftone not-found min-h-[55vh]"><div class="shell"><h1 class="display-title mt-4">This page could not be found.</h1><p class="mt-5 text-muted">The link may have changed or the page may no longer exist.</p><a class="button-primary mt-8" href="/">Return home ↗</a><a class="text-link" href="/services/">Explore event services ↗</a></div></section>` });

function sitemapImagesFor(route) {
  const images = [];
  const seen = new Set();
  const add = (path, caption) => {
    if (seen.has(path)) return;
    seen.add(path);
    images.push({ path, caption });
  };
  const hero = heroImages[route];
  if (hero) add(hero[0], hero[1]);

  if (route === '/') {
    add('event-decoration/black-gold-banquet-table.webp', 'Elegant event decor and party table styling by Olseda Events');
    add('private-catering/jollof-meal-trays.webp', 'Party catering trays prepared by Olseda Events, a Nuneaton event caterer');
    add('kids-experiences.webp', "Kids' party experience details by Olseda Events");
  }
  if (route === '/services/') {
    serviceCatalog.forEach((service) => add(service.cardImage, `${service.name} by Olseda Events`));
  }
  if (route === '/services/private-catering/') {
    privateCateringImages.forEach(([src, alt]) => add(`private-catering/${src}`, alt));
  }
  if (route === '/services/drinks-services/') {
    drinksImages.forEach(([src, alt]) => add(`drinks/${src}`, alt));
  }
  if (route === '/services/kids-experiences/') {
    kidsImages.forEach(([src, alt]) => add(`kids/${src}`, alt));
  }
  if (route === '/services/event-decoration/') {
    eventDecorationImages.forEach(([src, alt]) => add(`event-decoration/${src}`, alt));
  }
  if (route === '/services/rentals/') {
    add('rentals/gold-chiavari-table-setting.webp', 'Gold Chiavari chairs and a round table set for an event');
    add('rentals/rental-options.webp', 'EventsbyOlseda chair and table rental options');
  }
  return images;
}

await rm(out, { recursive: true, force: true });
await mkdir(join(out, 'assets/css'), { recursive: true });
await mkdir(join(out, 'assets/js'), { recursive: true });
await cp(join(root, 'src/assets/images'), join(out, 'assets/images'), { recursive: true });
await cp(join(root, 'src/assets/fonts'), join(out, 'assets/fonts'), { recursive: true });
await cp(join(root, 'src/site.js'), join(out, 'assets/js/site.js'));
await cp(join(root, 'node_modules/lenis/dist/lenis.min.js'), join(out, 'assets/js/lenis.min.js'));
await cp(join(root, 'node_modules/lenis/dist/lenis.css'), join(out, 'assets/css/lenis.css'));

for (const [route, html] of pages) {
  const target = route === '/' ? join(out, 'index.html') : join(out, route.slice(1), 'index.html');
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html);
}
await writeFile(join(out, '404.html'), notFound);
await writeFile(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /404.html\n\nSitemap: ${domain}/sitemap.xml\n`);
const sitemapUrls = routes.map((route) => {
  const priority = route === '/' ? '1.0' : route === '/services/' ? '0.9' : route.startsWith('/services/') ? '0.8' : ['/about/', '/book-your-event/'].includes(route) ? '0.7' : '0.5';
  const images = sitemapImagesFor(route).map((image) => `<image:image><image:loc>${esc(`${domain}/assets/images/${image.path}`)}</image:loc><image:caption>${esc(image.caption)}</image:caption></image:image>`).join('');
  return `<url><loc>${domain}${route}</loc><lastmod>${buildDate}</lastmod><changefreq>${route.startsWith('/services/') ? 'monthly' : 'yearly'}</changefreq><priority>${priority}</priority>${images}</url>`;
}).join('');
await writeFile(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${sitemapUrls}</urlset>\n`);

console.log(`Generated ${pages.size + 1} HTML pages in ${out}`);
