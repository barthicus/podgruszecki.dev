import type { ImageMetadata } from 'astro'

import buildingViewer from '@/assets/projects/building-viewer.png'
import cfgConstruction from '@/assets/projects/cfg/configurator-garage-construction.png'
import cfgGates from '@/assets/projects/cfg/configurator-garage-gates.png'
import cfgPdf from '@/assets/projects/cfg/configurator-garage-PDF.png'
import cfgGarage from '@/assets/projects/cfg/configurator-garage.png'
import cfgKennel from '@/assets/projects/cfg/configurator-kennel.png'
import cfgMobile from '@/assets/projects/cfg/configurator-mobile.png'
import covidpass from '@/assets/projects/covidpass.png'
import coverConfigurator from '@/assets/projects/covers/3d-configurator.webp'
import coverViewer from '@/assets/projects/covers/3d-viewer.webp'
import coverRoutes from '@/assets/projects/covers/routes-planner.webp'
import coverGuardAfter from '@/assets/projects/covers/update-guard-after.webp'
import coverGuardBefore from '@/assets/projects/covers/update-guard-before.webp'
import coverVoltiso from '@/assets/projects/covers/voltiso.webp'
import painTracker from '@/assets/projects/painTracker.png'
import portfolio from '@/assets/projects/portfolio.png'
import rpMap from '@/assets/projects/rp/routes-planner-map.png'
import rpOrder from '@/assets/projects/rp/routes-planner-order.png'
import rpPdf from '@/assets/projects/rp/routes-planner-pdf.png'
import rpRoute from '@/assets/projects/rp/routes-planner-route.png'
import rpRoutes from '@/assets/projects/rp/routes-planner-routes.png'
import rpUsers from '@/assets/projects/rp/routes-planner-users.png'
import taurustal from '@/assets/projects/taurustal.png'
import tradeshowDashboard from '@/assets/projects/tradeshow/tradeshow-dashboard.png'
import tradeshowHome from '@/assets/projects/tradeshow/tradeshow-home.png'
import tradeshowMobile from '@/assets/projects/tradeshow/tradeshow-mobile.png'
import telePatient from '@/assets/projects/tele/telehealth-patient.png'
import teleDashboard from '@/assets/projects/tele/telehealth-dashboard.png'
import updateGuard from '@/assets/projects/update-guard.png'
import voltisoContact from '@/assets/projects/voltiso/voltiso-contact.png'
import voltisoHero from '@/assets/projects/voltiso/voltiso-hero.png'
import voltisoMobile from '@/assets/projects/voltiso/voltiso-mobile.png'
import voltisoServices from '@/assets/projects/voltiso/voltiso-services.png'
import voltisoWhy from '@/assets/projects/voltiso/voltiso-why.png'
import voltisoWork from '@/assets/projects/voltiso/voltiso-work.png'
import type { Lang } from '@/i18n'
import { projectsPl } from '@/i18n/pl'

export type Shot = { src: ImageMetadata; alt: string }

export type CoverArtName = 'portfolio' | 'entry' | 'pulse' | 'taurus'

/** Pictures from the app, laid out by CoverImage.astro; "pair" takes two */
export type CoverImage = { layout: 'map' | 'cutout' | 'window' | 'pair' | 'fade'; src: ImageMetadata | ImageMetadata[] }

/** Thumbnail, see ProjectCover.astro. Keep both texts short: they are set large. */
export type Cover = {
  /** "\n" breaks the line */
  title: string
  note: string
  image?: CoverImage
  art?: CoverArtName
  /** Accent colour */
  color: string
}

export type Project = {
  slug: string
  title: string
  /** YYYY-MM, used for sorting */
  date: string
  /** Shown instead of the year, e.g. "since 2019" */
  period?: string
  industry: string
  summary: string
  /** Short, measurable outcome shown on featured cards */
  impact?: string
  description: string[]
  link?: string
  tags: string[]
  /** Thumbnail; needed for selected projects and for those that are not featured */
  cover?: Cover
  /** Screens, shown only in the project's details and enlarged on click */
  gallery?: Shot[]
  /** Looping muted video shown as the first gallery item (files in /public) */
  video?: { mp4: string; webm: string; poster: string }
  /** Screens are re-created with fictional data and branding */
  anonymised?: boolean
  featured?: boolean
  /** Also shown in "Selected work" on the home page (keep to 3) */
  selected?: boolean
}

const allProjects: Project[] = [
  {
    slug: 'routes-planner',
    title: 'Routes Planner',
    date: '2026-09',
    period: 'since 2012',
    industry: 'Manufacturing · own product',
    summary:
      'Order management and delivery route planning system for manufacturers. I designed and built it from scratch, from the database to the UI.',
    impact: '~50,000 orders processed · used daily by 11 companies',
    description: [
      'Dispatchers see every order as a marker on the map, group orders into routes for drivers and notify customers automatically by email and SMS. Orders are imported from external sales platforms (Base.com API).',
      'Version 2 was a full rewrite: route planning and optimisation, user roles and intermediaries, extended order statuses, archive and trash, PDF/DOC documents for routes and production, and fast handling of large data sets.',
      'Used every day by 11 companies, with around 50,000 orders processed so far. A multi-tenant SaaS version is in development.'
    ],
    tags: ['Vue.js', 'Symfony', 'API Platform', 'MySQL / PostgreSQL', 'Mapbox', 'Full-stack'],
    cover: { title: 'Routes\nPlanner', note: 'Orders and delivery routes', image: { layout: 'map', src: coverRoutes }, color: '#2dd4bf' },
    gallery: [
      { src: rpMap, alt: 'Routes Planner: orders list next to a map with order markers' },
      { src: rpOrder, alt: 'Routes Planner: order details with customer, product, payment, route and history' },
      { src: rpRoutes, alt: 'Routes Planner: planned routes list with route colours and their orders on the map' },
      { src: rpRoute, alt: 'Routes Planner: route details with stops, payments and customer notifications' },
      { src: rpPdf, alt: 'Routes Planner: generated route PDF for the driver with order and product details' },
      { src: rpUsers, alt: 'Routes Planner: users list with account details and Gmail sending settings' }
    ],
    anonymised: true,
    featured: true,
    selected: true
  },
  {
    slug: '3d-configurator',
    title: '3D Garage & Kennel Configurator',
    date: '2026-06',
    period: 'since 2017',
    industry: 'Steel industry · e-commerce',
    summary:
      'Real-time 3D configurator where customers design a steel garage or dog kennel, see the price instantly and send an order.',
    impact: 'Used by Robstal, At-Stal, Blach-Trans and Taurustal · a large share of their orders starts here',
    description: [
      'It started as a form-based price calculator and grew into a full 3D configurator, first in Vue.js and now in React with Three.js.',
      'Customers choose dimensions, roof, gates, construction profiles and colours while the 3D model and price update live. Every configuration can be exported to a PDF with technical drawings and sent as an order.'
    ],
    link: 'https://konfigurator-robstal.bluepear.pl',
    tags: ['React', 'Three.js'],
    cover: { title: 'Configurator', note: 'Garages and kennels in 3D', image: { layout: 'cutout', src: coverConfigurator }, color: '#38bdf8' },
    video: {
      mp4: '/media/configurator-3d.mp4',
      webm: '/media/configurator-3d.webm',
      poster: '/media/configurator-3d-poster.webp'
    },
    gallery: [
      { src: cfgGarage, alt: '3D garage configurator: options panel and live 3D preview' },
      { src: cfgGates, alt: 'Configurator: garage gate type, size and position' },
      { src: cfgConstruction, alt: 'Configurator: construction profile selection' },
      { src: cfgPdf, alt: 'Configurator: generated PDF with technical drawings' },
      { src: cfgKennel, alt: '3D dog kennel configurator with price' },
      { src: cfgMobile, alt: 'Configurator on a mobile phone' }
    ],
    featured: true,
    selected: true
  },
  {
    slug: 'telehealth-platform',
    title: 'Telehealth Platform',
    date: '2026-03',
    period: 'since 2018',
    industry: 'Healthcare · US medical practice',
    summary:
      'Video consultation platform for a US medical practice: scheduling, video calls and chat with patients, documents and payments.',
    impact: '~30 doctors daily · ~6,000 patients · ~6,500 consultations',
    description: [
      'Patients book a slot, pay and join a video consultation with chat from the browser. Doctors manage their calendars, patients and shared medical documents; admins get reporting and CSV exports.',
      'Launched just before the COVID-19 pandemic and used every day by around 30 doctors. So far it has handled nearly 6,000 patients and 6,500 consultations.'
    ],
    tags: ['Next.js', 'Firebase', 'Twilio Video & Chat', 'Stripe', 'TypeScript'],
    gallery: [
      { src: teleDashboard, alt: 'Telehealth platform: admin dashboard with consultations and patients' },
      { src: telePatient, alt: 'Telehealth platform: patient profile with consultations, imaging studies, payments and documents' }
    ],
    anonymised: true,
    featured: true
  },
  {
    slug: 'trade-show-platform',
    title: 'Trade Show Demo Platform',
    date: '2019-11',
    period: 'since 2019',
    industry: 'Healthcare · global medtech company',
    summary:
      'Web and mobile platform for planning and running product demos at US trade shows. As the lead developer I built most of it from scratch.',
    impact: '15 shows a year · up to ~1,000 users during a 3-day show',
    description: [
      'Attendees book product demos, presenters manage their schedules and capture leads, and staff check visitors in by scanning QR codes in the mobile app. Reports and captured conversations sync to the CRM.',
      'Runs about 15 trade shows a year, including 3 large ones with around 1,000 users over three days. I lead development, and two other developers help with selected parts.'
    ],
    tags: ['Next.js', 'Expo', 'Firebase', 'Salesforce', 'SendGrid', 'Sentry'],
    gallery: [
      { src: tradeshowHome, alt: 'Trade show platform: active and upcoming trade shows with featured product demos' },
      { src: tradeshowDashboard, alt: 'Trade show platform: back-office dashboard with demos, meetings, leads and reports' },
      { src: tradeshowMobile, alt: 'Trade show platform: mobile QR check-in' }
    ],
    anonymised: true,
    featured: true
  },
  {
    slug: 'voltiso-website',
    title: 'Voltiso website',
    date: '2026-11',
    industry: 'Software studio · company website',
    summary:
      'New website of Voltiso, the software studio I am a partner in. I designed and built it: a fast, static site that presents our work, services and process.',
    impact: 'Lighthouse 97 mobile / 100 desktop · 100 for Accessibility, Best Practices and SEO',
    description: [
      'Built with Astro and hand-written CSS, without a UI framework: animated hero, case study pages, interactive panels, process timeline, services and FAQ. Responsive from phone to desktop.',
      'SEO and AI search are built in: JSON-LD structured data on every page (Organization, FAQPage, CollectionPage, WebPage and CreativeWork for case studies), sitemap and llms.txt. The contact form sends messages through a serverless endpoint on Vercel, protected by Cloudflare Turnstile and a strict Content Security Policy.'
    ],
    link: 'https://voltiso.com',
    tags: ['Astro', 'TypeScript', 'CSS', 'Vercel', 'Cloudflare Turnstile'],
    cover: { title: 'Voltiso', note: 'Software studio website', image: { layout: 'window', src: coverVoltiso }, color: '#a78bfa' },
    gallery: [
      { src: voltisoHero, alt: 'Voltiso website: hero with the headline "Your product team, faster with AI"' },
      { src: voltisoWork, alt: 'Voltiso website: selected work with case study cards' },
      { src: voltisoWhy, alt: 'Voltiso website: interactive panels explaining how the team works' },
      { src: voltisoServices, alt: 'Voltiso website: services with technology tags' },
      { src: voltisoContact, alt: 'Voltiso website: contact form with budget and project details' },
      { src: voltisoMobile, alt: 'Voltiso website on a mobile phone' }
    ],
    featured: true,
    selected: true
  },
  {
    slug: 'update-guard',
    title: 'update-guard',
    date: '2026-12',
    industry: 'Open source',
    summary: 'Command-line tool and GitHub Action that compares a site before and after a dependency update and says in plain English what changed.',
    description: [
      'A command-line tool and GitHub Action that compares a site before and after a dependency update. It opens the pages in Chrome at several screen widths and reports what changed, with before and after pictures.',
      'On this portfolio it checks dependency updates: minor ones that change nothing on the site are merged automatically.'
    ],
    link: 'https://github.com/barthicus/update-guard',
    tags: ['Node.js', 'Playwright', 'GitHub Actions'],
    cover: { title: 'update-guard', note: 'Safe dependency updates', image: { layout: 'pair', src: [coverGuardBefore, coverGuardAfter] }, color: '#facc15' },
    gallery: [{ src: updateGuard, alt: 'update-guard: report with before and after pictures of each difference' }]
  },
  {
    slug: 'portfolio',
    title: 'This portfolio',
    date: '2026-10',
    industry: 'Personal',
    summary: 'Static Astro site with zero client-side framework, generated CV and full SEO setup.',
    description: [
      'Rebuilt from Next.js to Astro: static HTML, no client-side framework and an optimised image pipeline.',
      'The CV is rendered from the same data as the website and exported to PDF at build time.'
    ],
    link: 'https://podgruszecki.dev',
    tags: ['Astro', 'TypeScript', 'Tailwind CSS'],
    cover: { title: 'Portfolio', note: 'podgruszecki.dev', art: 'portfolio', color: '#2dd4bf' },
    gallery: [{ src: portfolio, alt: 'This portfolio: home page' }]
  },
  {
    slug: 'covid-entry-screening',
    title: 'COVID-19 Entry Screening',
    date: '2021-06',
    industry: 'Healthcare',
    summary: 'Health screening app that helped a medical facility decide who could come in during the COVID-19 pandemic.',
    description: [
      'Employees and patients answered a symptom survey, and the facility used it to decide whether they could enter. The saved surveys documented the reason for each decision for legal purposes.',
      'Next.js and TypeScript web app with Firebase authentication and database.'
    ],
    tags: ['Next.js', 'TypeScript', 'Firebase', 'Material UI'],
    cover: { title: 'Entry\nScreening', note: 'COVID-19 health survey', art: 'entry', color: '#34d399' },
    gallery: [{ src: covidpass, alt: 'COVID-19 Entry Screening: survey filled in on behalf of a patient' }]
  },
  {
    slug: 'pain-tracker',
    title: 'Pain Tracker',
    date: '2020-04',
    industry: 'Healthcare',
    summary: 'Patient symptom tracking: mobile app for patients and web dashboard for doctors.',
    description: [
      'Doctors manage patients, symptoms and medications in a web dashboard; patients track symptoms in a mobile app and send reports to their doctors.',
      'Expo mobile app with AWS Cognito, React + Material UI dashboard, AWS S3 for images and AWS Lambda for emailed reports.'
    ],
    tags: ['Expo', 'React', 'AWS', 'Material UI'],
    cover: { title: 'Pain\nTracker', note: 'Symptom diary', art: 'pulse', color: '#60a5fa' },
    gallery: [{ src: painTracker, alt: 'Pain Tracker: mobile app screens' }]
  },
  {
    slug: '3d-reconstruction-viewer',
    title: '3D Reconstruction Viewer',
    date: '2019-07',
    industry: 'Construction',
    summary: 'Browser viewer for navigating a 3D reconstruction of a building.',
    description: [
      'React and Three.js app for exploring a 3D building model with virtual markers, hosted on AWS S3 + CloudFront with a Material UI interface.'
    ],
    tags: ['React', 'Three.js', 'AWS', 'Material UI'],
    cover: { title: '3D Viewer', note: 'Building reconstruction', image: { layout: 'fade', src: coverViewer }, color: '#22d3ee' },
    gallery: [{ src: buildingViewer, alt: 'Illustration: 3D Reconstruction Viewer with a sample building' }]
  },
  {
    slug: 'taurustal',
    title: 'Taurustal 3D configurator',
    date: '2017-08',
    industry: 'Steel industry',
    summary: 'My first 3D garage configurator: Vue.js and Three.js, with a WordPress admin panel for pricing.',
    description: [
      'Responsive 3D garage configurator for ordering custom garages. A custom WordPress plugin lets the company manage prices and parameters.'
    ],
    link: 'https://pl.taurustal.com',
    tags: ['Vue.js', 'Three.js', 'WordPress'],
    cover: { title: 'Taurustal', note: '3D configurator', art: 'taurus', color: '#f87171' },
    gallery: [{ src: taurustal, alt: 'Taurustal website with the garage configurator in the menu' }]
  }
]

export const projects = allProjects.toSorted((a, b) => b.date.localeCompare(a.date))
export const featuredProjects = allProjects.filter(p => p.featured)
export const selectedProjects = allProjects.filter(p => p.selected)
export const projectYear = (p: Project) => p.date.slice(0, 4)
export const projectPeriod = (p: Project) => p.period ?? projectYear(p)

// --- Localised getters -----------------------------------------------------


const localise = (p: Project, lang: Lang): Project => {
  const pl = lang === 'pl' ? projectsPl[p.slug] : undefined
  if (!pl) return p
  return {
    ...p,
    title: pl.title ?? p.title,
    period: pl.period ?? p.period,
    industry: pl.industry,
    summary: pl.summary,
    impact: pl.impact ?? p.impact,
    description: pl.description,
    tags: pl.tags ?? p.tags,
    cover: p.cover && { ...p.cover, ...pl.cover },
    gallery: p.gallery?.map((shot, i) => ({ ...shot, alt: pl.galleryAlts?.[i] ?? shot.alt }))
  }
}

export const getProjects = (lang: Lang) => projects.map(p => localise(p, lang))
export const getFeaturedProjects = (lang: Lang) => featuredProjects.map(p => localise(p, lang))
export const getSelectedProjects = (lang: Lang) => selectedProjects.map(p => localise(p, lang))
