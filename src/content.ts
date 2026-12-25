// All portfolio content lives here — edit this file to update the site.

import desnarler1Img from './assets/projects/desnarler-1.webp'
import desnarler2Img from './assets/projects/desnarler-2.webp'
import desnarler3Img from './assets/projects/desnarler-3.webp'
import desnarler4Img from './assets/projects/desnarler-4.webp'
import desnarler5Img from './assets/projects/desnarler-5.webp'
import desnarler6Img from './assets/projects/desnarler-6.webp'
import desnarler7Img from './assets/projects/desnarler-7.webp'
import desnarlerThumbImg from './assets/projects/desnarler-thumb.webp'
import gaggiaImg from './assets/projects/gaggia.webp'
import goat1Img from './assets/projects/goat1.webp'
import goat2Img from './assets/projects/goat2.webp'
import goat3Img from './assets/projects/goat3.webp'
import goat4Img from './assets/projects/goat4.webp'
import goat5Img from './assets/projects/goat5.webp'
import goatDemoPoster from './assets/projects/goat-demo-poster.webp'
import goatDemoVideo from './assets/projects/goat-demo.mp4'
import goatThumbImg from './assets/projects/goat-thumb.webp'
import holyHabitsImg from './assets/projects/holyhabits.webp'
import makeYourOwnRingImg from './assets/projects/makeyourownring.webp'
import oshopWorkshopImg from './assets/projects/oshop-workshop.webp'
import plates0850Img from './assets/projects/plates-0850.webp'
import plates0852Img from './assets/projects/plates-0852.webp'
import plates0921Img from './assets/projects/plates-0921.webp'
import plates0925Img from './assets/projects/plates-0925.webp'
import plates0930Img from './assets/projects/plates-0930.webp'
import platesThumbImg from './assets/projects/plates-thumb.webp'
import roboRobertaImg from './assets/projects/robo-roberta.webp'
import tvPanelImg from './assets/projects/tvpanel.webp'
import unterDerHandImg from './assets/projects/unterderhand.webp'
import uvToast1Img from './assets/projects/uv-toast-1.webp'
import uvToast2Img from './assets/projects/uv-toast-2.webp'
import uvToast3Img from './assets/projects/uv-toast-3.webp'
import uvToastDemoPoster from './assets/projects/uv-toast-demo-poster.webp'
import uvToastDemoVideo from './assets/projects/uv-toast-demo.mp4'
import uvToastThumbImg from './assets/projects/uv-toast-thumb.webp'

// kind picks the color, size the weight in the skills mix
export type Skill = {
  name: string
  kind: 'code' | 'hardware' | 'craft' | 'life'
  size?: 1 | 2 | 3
  note?: string
}

export type Project = {
  title: string
  description?: string
  tags?: string[]
  links?: { label: string; href: string }[]
  // Projects with a slug get their own page at /project/<slug>/
  slug?: string
  details?: string[]
  images?: { src: string; alt: string }[]
  // Shown after the images on the project page
  video?: { src: string; poster: string; label: string }
  // Cover for the project tile; defaults to the first image
  thumbnail?: { src: string; alt: string }
}

export type Experience = {
  role: string
  company: string
  period?: string
  summary?: string
  details?: string[]
}

export const profile = {
  name: 'Urs Schmidt',
  alias: 'the.not.so.distant.future',
  role: 'Software Engineer',
  tagline: 'Building for the web — and repairing, recycling and wiring up everything else.',
  about: [
    "Hi, I'm Urs. I'm primarily a web developer, but I also enjoy building, repairing, and recycling things with electronics, robotics, modular synths, woodworking, and much more. Check out my projects on Hackaday if you would like to know more.",
    "I enjoy boxing and other sports, and I walk long distances. I'm into all kinds of music, concerts, and records, ranging from Jazz to Punk. I care about the climate crisis, social justice, dark literature, and my balcony.",
  ],
  focus: ['software development', 'electronics', 'woodworking', 'making', 'whatever needs to be DIYed'],
  email: 'ufogreeks@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/ZenVega' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/urs-schmidt/' },
    { label: 'Hackaday', href: 'https://hackaday.io/ZenVega' },
    { label: 'Instagram', href: 'https://www.instagram.com/the.not.so.distant.future/' },
  ],
}

export const skillsOverview: string[] = [
  "On the web, I mostly work in TypeScript, building websites, web apps and mobile apps. Along the way at Technologiestiftung Berlin, diva-e and stern105 I've always shipped in agile teams, for a while as Scrum Master.",
  "Away from the browser I like to go lower level: C and C++, microcontrollers like the RP2040 and RISC-V chips, QMK firmware, PCB design in KiCad, and 3D modelling in Fusion360 and FreeCAD for printing. Lately that turns into macropads and noise-making badge add-ons, and into workshops where I teach other people to build them.",
  "Before coding I built film sets and props, ran a bar with a team of 14, and studied landscape architecture. That still shows: I like making things with my hands, fixing what's broken, and turning other people's trash into something new.",
]

// Not rendered at the moment — the Skills section shows skillsOverview instead.
// Deliberately shuffled — the mix is the point
export const skills: Skill[] = [
  { name: 'TypeScript', kind: 'code', size: 3, note: 'every day' },
  { name: 'soldering', kind: 'hardware', size: 3 },
  { name: 'set building', kind: 'craft', size: 2 },
  { name: 'Next.js', kind: 'code', size: 2, note: 'bread and butter' },
  { name: 'turning street trash into gadgets', kind: 'hardware', size: 1 },
  { name: 'p5.js', kind: 'code', note: 'animations & little games' },
  { name: 'modular synths', kind: 'hardware', size: 2 },
  { name: 'running a bar', kind: 'life', size: 2 },
  { name: 'KiCad', kind: 'hardware', size: 2 },
  { name: 'Tailwind', kind: 'code' },
  { name: 'boxing', kind: 'life' },
  { name: 'C / C++', kind: 'code', size: 2, note: '42 Berlin' },
  { name: 'woodworking', kind: 'craft', size: 2 },
  { name: 'QMK firmware', kind: 'hardware' },
  { name: 'React', kind: 'code', size: 3 },
  { name: 'React Native', kind: 'code', size: 2, note: 'mobile apps' },
  { name: 'teaching workshops', kind: 'life', size: 2 },
  { name: 'RISC-V microcontrollers', kind: 'hardware' },
  { name: 'Vue.js', kind: 'code' },
  { name: 'prop making', kind: 'craft' },
  { name: 'RP2040', kind: 'hardware' },
  { name: 'Scrum', kind: 'life', note: 'certified' },
  { name: 'Python', kind: 'code', note: 'micro & data science' },
  { name: 'PCB design', kind: 'hardware', size: 2 },
  { name: 'set dressing', kind: 'craft' },
  { name: 'Node.js / Express', kind: 'code' },
  { name: 'walking very long distances', kind: 'life' },
  { name: '3D printing', kind: 'hardware', size: 2 },
  { name: 'Styled Components', kind: 'code' },
  { name: 'robotics', kind: 'hardware', size: 3 },
  { name: 'landscape architecture', kind: 'craft' },
  { name: 'FastAPI / Flask', kind: 'code' },
  { name: 'managing a team of 14', kind: 'life' },
  { name: 'Fusion360 / FreeCAD', kind: 'hardware' },
  { name: 'Linux', kind: 'code', note: 'system & network programming' },
  { name: 'repairing things', kind: 'craft', size: 2 },
  { name: 'Storybook & Storyblok', kind: 'code' },
  { name: 'WS2812B blinkenlights', kind: 'hardware' },
  { name: 'record digging', kind: 'life', note: 'jazz to punk' },
  { name: 'Figma / Illustrator / Photoshop', kind: 'craft' },
  { name: 'Git', kind: 'code', note: 'GitHub & GitLab' },
  { name: 'MIDI over USB', kind: 'hardware' },
  { name: 'production design', kind: 'craft' },
  { name: 'MongoDB / Supabase', kind: 'code' },
  { name: 'open source', kind: 'life', size: 2 },
  { name: 'WordPress & jQuery', kind: 'code', note: 'we all started somewhere' },
  { name: 'Jira / Asana', kind: 'life' },
  { name: 'driving the truck', kind: 'craft' },
  { name: 'tending my balcony', kind: 'life' },
]

export const webProjects: Project[] = [
  {
    title: 'Holy Habits',
    description: "Website for Nuria's yoga, coaching and essential oils practice.",
    links: [{ label: 'holyhabits.club', href: 'https://holyhabits.club/' }],
    images: [
      {
        src: holyHabitsImg,
        alt: 'The Holy Habits logo in thin black lettering with a pink dot, above the line yoga, coaching, oils.',
      },
    ],
  },
  {
    title: 'unter der hand',
    links: [{ label: 'unter-der-hand.netlify.app', href: 'https://unter-der-hand.netlify.app/en' }],
    images: [
      {
        src: unterDerHandImg,
        alt: 'Tattoo-style illustration of a peach rose wrapped in a yellow ribbon reading UNTER DER HAND, on a sage green background.',
      },
    ],
  },
  {
    title: 'ROBO + ROBERTA',
    description: 'Website for a series of picture books, audio plays and art projects about two robot friends.',
    links: [{ label: 'roboundroberta.de', href: 'https://roboundroberta.de/' }],
    images: [
      {
        src: roboRobertaImg,
        alt: 'Two grey clay robots, Robo and Roberta, on a yellow background under the title ROBO + ROBERTA, with a clay butterfly between them.',
      },
    ],
  },
  {
    title: 'Make Your Own Ring',
    description: 'Shop for a kit to design your own ring and have it cast in sterling silver.',
    links: [{ label: 'makeyourownring.nl', href: 'https://makeyourownring.nl/' }],
    images: [
      {
        src: makeYourOwnRingImg,
        alt: 'The make your own ring logo: a thick black ring topped with clusters of gems, above the words make your own ring.',
      },
    ],
  },
]

export const hardwareProjects: Project[] = [
  {
    title: "UV'ill be toast",
    slug: 'uv-ill-be-toast',
    description:
      'A toast-shaped PCB badge that measures UV radiation and tells you how burnt you are about to get. Hold the button and eight LEDs light up behind increasingly charred slices of bread. Fully analog: no microcontroller, no firmware.',
    details: [
      'A toast-shaped PCB badge that measures UV radiation and tells you how burnt you are about to get. Press and hold the button, and a column of eight LEDs lights up behind increasingly charred slices of bread, launched by a toaster in sunglasses.',
      'The scale runs from Warmed Bread and Lightly Golden via Butter Melter, Over-Toasted, Charcoal Dusting and Smoke Alarm up to Forgotten Bagel and, finally, Pompeii. It is for fun, so please don\'t rely on it for sun safety.',
      'The badge is fully analog: no microcontroller, no firmware. A GUVA-S12SD UV photodiode feeds a transimpedance amplifier, and two LM339 quad comparators check that signal against eight thresholds from a resistor ladder, one per LED. Two trimmers calibrate the bottom and the top of the scale.',
      'Power comes from two AAA batteries, boosted to 5 V. The button sits in series with the battery, so the badge only draws power while you press it. The sensor is on the back, so the back has to face the sun while measuring.',
      'An earlier build ran on a coin cell, until its boost converter failed. The troubleshooting notes are in the repository, along with the KiCad project, gerbers, bill of materials and artwork, all open source under the MIT license.',
    ],
    thumbnail: {
      src: uvToastThumbImg,
      alt: 'Five unpopulated toast-shaped badges fanned out on a terrazzo surface, showing a toaster in sunglasses launching labelled slices of toast.',
    },
    images: [
      {
        src: uvToast2Img,
        alt: "A black and copper toast-shaped circuit board, lettered UV'ill be toast!, in a holographic zip bag on a wooden floor.",
      },
      {
        src: uvToast1Img,
        alt: 'Five unpopulated toast-shaped badges fanned out on a terrazzo surface, showing a toaster in sunglasses launching labelled slices of toast.',
      },
      {
        src: uvToast3Img,
        alt: 'The back of an assembled badge with its soldered components, white line artwork of a sun and circuit traces, and a holder with two green AAA batteries.',
      },
    ],
    video: {
      src: uvToastDemoVideo,
      poster: uvToastDemoPoster,
      label: 'Demo: the badge held up to the camera while its slices of toast light up from the bottom to the top.',
    },
    tags: ['analog', 'UV sensor', 'LM339', 'KiCad'],
    links: [{ label: 'GitHub', href: 'https://github.com/ZenVega/UV_badge' }],
  },
  {
    title: 'macro_GOAT',
    slug: 'macro-goat',
    description:
      'The successor to the Disarray Desnarler: a custom macropad built around an RP2040-Zero with a 16-LED WS2812B array, hot-swap switches, and up to four optional EC11 rotary encoders. Configurable with VIA, with a prototyping area for your own hardware peripherals, and blinkier than ever.',
    details: [
      'The macro_GOAT is the successor to the Disarray Desnarler: a custom macropad built around an RP2040-Zero with a 16-LED WS2812B array, hot-swap switches, and up to four optional EC11 rotary encoders.',
      'You can configure it with VIA, and a prototyping area on the board leaves room to add your own hardware peripherals. It is also blinkier than ever.',
      'The hardware is fully published: KiCad project, gerbers, an SMD stencil and the bill of materials. The board started out under the name chaos_array, which the KiCad files still carry.',
      'The firmware is a QMK keymap that lives in the same repository as the Disarray Desnarler keymap, and the docs include a guide for flashing it. I also ran a macro_GOAT workshop at the OSHOP conference 2026.',
    ],
    thumbnail: {
      src: goatThumbImg,
      alt: 'A macro_GOAT with four black rotary encoders and clear pink and blue keycaps, its LED grid glowing blue and purple, plugged in over USB-C on a dark wooden table.',
    },
    images: [
      {
        src: goat5Img,
        alt: 'A macro_GOAT with four black rotary encoders and clear pink and blue keycaps, its LED grid glowing blue and purple, plugged in over USB-C on a dark wooden table.',
      },
      {
        src: goat1Img,
        alt: 'A bare black macro_GOAT circuit board with a 4×4 LED grid, a prototyping area, eight switch footprints and an RP2040-Zero soldered on.',
      },
      {
        src: goat2Img,
        alt: 'Three assembled macro_GOAT boards with blue key switches and rotary encoders on a workbench next to a soldering iron.',
      },
      {
        src: goat3Img,
        alt: 'A macro_GOAT with four rotary encoders and clear keycaps, plugged in over USB-C, some of its LEDs glowing green, on a speckled rubber floor.',
      },
      {
        src: goat4Img,
        alt: 'A macro_GOAT with eight purple keycaps and all sixteen LEDs lit red, plugged in over USB-C on an orange surface.',
      },
    ],
    video: {
      src: goatDemoVideo,
      poster: goatDemoPoster,
      label: 'Demo: a macro_GOAT on a laptop keyboard running a green matrix rain animation on its LEDs, with purple light trails when keys are pressed.',
    },
    tags: ['RP2040', 'QMK', 'WS2812B', 'KiCad'],
    links: [
      {
        label: 'Docs',
        href: 'https://github.com/ZenVega/disarray_desnarler_docs/tree/main/macro_GOAT',
      },
      { label: 'Firmware', href: 'https://github.com/ZenVega/qmk_disarray_desnarler' },
      {
        label: 'Demo video',
        href: 'https://github.com/ZenVega/disarray_desnarler_docs/blob/main/macro_GOAT/images/GOAT_demo.mp4',
      },
    ],
  },
  {
    title: 'Disarray Desnarler',
    slug: 'disarray-desnarler',
    description:
      'A solder-it-yourself macropad that runs on an RP2040. It runs QMK, comes with 4 keys and a fader and looks cool on your desk. Built with Hillary and Julia.',
    details: [
      "The Desktopordnungsamt brings you the world's #1 DIY customizable digital desktop organizer with re-chaotization feature that looks cool on your desk. That's short for: a DIY kit to solder, program and flash your own macropad and configure it to your personal requirements.",
      'Our initial use case was to help people get in touch with workspaces on their OS, but everyone should build their very own experience: favorite shortcuts, most used software, or even a MIDI controller for their favorite piece of equipment.',
      'The heart of the macropad is an RP2040. Version 0.5 uses a Seeed Xiao RP2040, version 1 switched to an RP2040-Zero. After prototyping on a breadboard, the schematics went onto a PCB designed in KiCad: four hot-swappable Cherry MX-style key switches, a 75 mm fader, an SPDT switch and three LEDs.',
      'The key switches are multiplexed in rows and columns, with a diode on each switch against ghosting. A switch on the back toggles between two configurations, the fader is buffered with a capacitor and read via the ADC, and the LEDs show which layer is active.',
      'It runs QMK. The docs include a flashing guide and configurations for OS workspace navigation, a MIDI controller and some simple key combos. All code and files are open source under the MIT license. Built with Hillary and Julia, and taught as a workshop at 39C3.',
    ],
    thumbnail: {
      src: desnarlerThumbImg,
      alt: 'A Disarray Desnarler in a yellow acrylic case with blue, pink and two smoky keycaps, next to a cat figurine and a red USB cable.',
    },
    images: [
      {
        src: desnarler1Img,
        alt: 'A Disarray Desnarler in a translucent blue acrylic case with four pink keycaps and a pink fader cap, under blue light.',
      },
      {
        src: desnarler2Img,
        alt: 'A Disarray Desnarler in a yellow engraved acrylic case standing on a wooden table next to a painted wooden bull figurine.',
      },
      {
        src: desnarler3Img,
        alt: 'A Disarray Desnarler in a yellow acrylic case with blue, pink and two smoky keycaps, next to a cat figurine and a red USB cable.',
      },
      {
        src: desnarler4Img,
        alt: 'Desnarler parts laid out: an assembled orange unit, a bare board under a clear Disarray top plate, four blue switches and a neon green top plate engraved with binary.',
      },
      {
        src: desnarler5Img,
        alt: 'A Desnarler kit: the bare circuit board, bags of resistors and diodes, blue switches, pink keycaps, a slide fader and a Disarray desnarler card.',
      },
      {
        src: desnarler6Img,
        alt: 'Three Disarray Desnarler macropads, each with four keys and a fader, in orange, neon green and translucent blue acrylic cases.',
      },
      {
        src: desnarler7Img,
        alt: 'A Disarray Desnarler in a yellow acrylic case propped on an orange acrylic rod on a woven rug.',
      },
    ],
    tags: ['RP2040', 'QMK', 'KiCad', 'DIY kit'],
    links: [
      { label: 'Hackaday', href: 'https://hackaday.io/project/204536-disarray-desnarler' },
      { label: 'Docs', href: 'https://github.com/ZenVega/disarray_desnarler_docs' },
      { label: 'QMK configs', href: 'https://github.com/ZenVega/qmk_disarray_desnarler' },
    ],
  },
  {
    title: 'Gaggia Classic Scale Mod',
    slug: 'gaggia-scale-mod',
    description:
      'A scale built into the drip tray of a Gaggia Classic that controls how long the espresso shot pours. Load cells under the tray feed an Arduino Nano via two HX711 amplifiers; a rotary encoder sets the target weight and tares the scale. Inspired by the Gaggiuino project, whose 3D-printable load cell mount it uses.',
    details: [
      'I took inspiration from the amazing Gaggiuino project, but the only part I really wanted was the scale built into the base of the machine. Ever since I got this machine, the distance between the portafilter and the drip tray annoyed me: there is no room for both a scale and a cup in between. Load cells to the rescue.',
      "I used Gaggiuino's 3D-printable files to build the load cell mount below the drip tray, and connected the load cells to an Arduino Nano via two HX711 amplifier boards.",
      'A rotary encoder changes the target weight of the shot and saves it to EEPROM. Pressing the encoder tares the scale to zero.',
    ],
    images: [
      {
        src: gaggiaImg,
        alt: 'A Gaggia Classic espresso machine with the portafilter in place and a small circuit board with a display mounted on top.',
      },
    ],
    tags: ['Arduino', 'load cells', 'HX711', '3D printing'],
    links: [
      { label: 'Hackaday', href: 'https://hackaday.io/project/203943-gaggia-classic-scale-mod' },
      { label: 'Code', href: 'https://github.com/ZenVega/Gaggia_Scale_Module/tree/main' },
      { label: 'Video', href: 'https://youtube.com/shorts/G5Hq_KEejkw' },
      { label: 'Gaggiuino', href: 'https://github.com/Zer0-bit/gaggiuino' },
    ],
  },
  {
    title: 'RGB LED Controls from a Vintage TV Panel',
    slug: 'tv-panel-led-controls',
    description:
      "Workbench lighting from a wrecked tube TV found on the street: its brightness, contrast and volume slide potentiometers now dim the red, green and blue channels of an LED strip via 555/556 timer PWM. Housed in a 3D-printed case, with the LEDs hidden in aluminium tubes behind milky glass. Schematic based on Lb_20's instructions.",
    details: [
      'I found an old wrecked tube TV in front of my house with these cool-looking slide potentiometers for brightness, contrast and volume. I needed proper lighting for my workbench, so I turned them into a controller for an LED strip, using three of the sliders to dim each color separately.',
      "I had used a 555 for PWM control before and looked for good schematics to repurpose. The circuit is based on excellent instructions by Lb_20. I added a kill switch to the 12 V live wire and swapped in the resistors I found — the values don't quite match, but since they basically work as voltage dividers it doesn't really matter.",
      'The electronics sit in a 3D-printed case with two mounting screws to attach it to my shelf, and the LED strips hide in aluminium tubes with milky glass for decent diffusion. Super happy with how it turned out.',
    ],
    images: [
      {
        src: tvPanelImg,
        alt: "A black 3D-printed box topped with the TV's control panel: three slide potentiometers next to small icons, with a red and yellow cable coming out the back.",
      },
    ],
    tags: ['555 / 556 timers', 'PWM', 'upcycling', '3D printing'],
    links: [
      { label: 'Hackaday', href: 'https://hackaday.io/project/196360-rgb-led-controls-from-vintage-tv-panel' },
      { label: 'Video', href: 'https://youtu.be/5DjV9LJLL90' },
    ],
  },
  {
    title: 'Plates',
    slug: 'plates',
    thumbnail: {
      src: platesThumbImg,
      alt: 'Three hand-lettered plates hanging on a white wall: Schuld & Sühne, Game Over and not today satan.',
    },
    images: [
      {
        src: plates0852Img,
        alt: 'A white plate with a green and gold border, hand-lettered in black blackletter: not today satan.',
      },
      {
        src: plates0850Img,
        alt: 'Close-up of the not today satan lettering on the plate with the green and gold border.',
      },
      {
        src: plates0921Img,
        alt: 'A collector plate painted with kittens by a window, lettered Game Over in black with a yellow outline.',
      },
      {
        src: plates0925Img,
        alt: 'A small plate with a wide-eyed black and white kitten, lettered Schuld & Sühne in white.',
      },
      {
        src: plates0930Img,
        alt: 'The three plates hung together on a wall above a framed circuit board and a frame of pressed alpine flowers.',
      },
    ],
    tags: ['upcycling', 'hand lettering', 'thrifted'],
  },
]

// Shown under the hardware projects
export const moreBuilds = [
  { label: 'Hackaday', href: 'https://hackaday.io/ZenVega' },
  { label: 'Instagram', href: 'https://www.instagram.com/the.not.so.distant.future/' },
]

export const experience: Experience[] = [
  { role: 'Software Engineer', company: 'flowkey', period: '2025 — now' },
  {
    role: 'Web Developer',
    company: 'Technologiestiftung Berlin',
    period: '2022 — 2024',
    summary:
      'Working as a web developer with Next.js, Express.js, Tailwind and TypeScript, and implementing an agile routine as a Scrum Master.',
    details: [
      'AMAREX — tool for rainwater management to the increasing extreme stresses of heavy rainfall and drought',
      'Kiezbox 2.0 — alternative self-sufficient power communication network for emergencies',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'diva-e',
    period: '2021 — 2022',
    summary:
      'Next.js, Vue.js, Styled Components and TypeScript. Agency experience with big clients in an agile team.',
  },
  {
    role: 'Web Developer',
    company: 'stern105',
    period: '2021 — 2022',
    summary: 'Web developer in a small agency, working with WordPress, JavaScript and jQuery.',
  },
]

export const education: Experience[] = [
  {
    role: 'Software Engineering',
    company: '42 Berlin',
    summary:
      'Software engineering school with a focus on low level C, OOP in C++, Linux, network and system programming, algorithms and data structures.',
  },
  { role: 'Scrum Master Certificate', company: 'CSM® Training', period: '2023' },
  {
    role: 'Digital Shaper Program',
    company: 'TechLabs',
    period: '2020',
    summary: '6 month data science bootcamp',
  },
  { role: 'Full Stack Web Development Course', company: 'Codecademy', period: '2020' },
  { role: 'Landscape Architecture', company: 'TU Berlin', period: '2009 — 2015' },
]

export const beforeCoding: Experience[] = [
  {
    role: 'Founder',
    company: 'Tennis Bar',
    period: '2016 — 2019',
    summary:
      'Running a cozy place in Berlin/Neukölln, including a venue and an atelier, and managing a team of 14 people.',
  },
  {
    role: 'Film Art Department, Advertisement & TV',
    company: 'Freelance',
    period: '2008 — 2019',
    summary:
      'Working in all kinds of disciplines such as production designer, set builder, set dresser, swing gang, prop assistant, construction and driver.',
  },
]

export type Workshop = {
  title: string
  event: string
  date?: string
  location?: string
  cohosts?: string[]
  description: string[]
  links?: { label: string; href: string }[]
  image?: { src: string; alt: string }
}

export const workshops: Workshop[] = [
  {
    title: 'macro_GOAT — DIY Macropad',
    event: '3rd Open Source Hardware Conference (OSHOP 2026)',
    date: '23 — 24 September 2026',
    location: 'Halle (Saale)',
    image: {
      src: oshopWorkshopImg,
      alt: 'Hands holding a freshly soldered macro_GOAT with its LED grid lit up, next to a soldering iron and tweezers on a workshop mat.',
    },
    description: [
      'A workshop around the macro_GOAT: a custom macropad built around an RP2040-Zero with a 16-LED WS2812B array, hot-swap switches, and up to four optional EC11 rotary encoders.',
      'The hardware is fully open source — KiCad project, gerbers, SMD stencil and bill of materials are published, and the firmware is a QMK keymap shared with the Disarray Desnarler.',
    ],
    links: [
      { label: 'OSHOP conference 2026', href: 'https://www.oshop-network.de/konferenz-2026/' },
      {
        label: 'Project docs on GitHub',
        href: 'https://github.com/ZenVega/disarray_desnarler_docs/tree/main/macro_GOAT',
      },
      { label: 'QMK firmware', href: 'https://github.com/ZenVega/qmk_disarray_desnarler' },
    ],
  },
  {
    title: 'Disarray Desnarler — Build and flash your DIY Macropad',
    event: '39th Chaos Communication Congress (39C3)',
    date: '29 December 2025',
    location: 'Hardware Hacking Area, Hamburg',
    cohosts: ['Hillary', 'Julia', 'fablab|nk'],
    description: [
      'A two-hour workshop where participants solder and flash their own macropad (aka mini keyboard) and configure it to their personal requirements. No prior knowledge required.',
      'The initial goal was to help people discover workspace management on their OS, but the macropad can be customized however you like: favorite keyboard shortcuts, launching apps with one button, software control, or even a MIDI-over-USB controller for music equipment.',
    ],
    links: [
      {
        label: 'Event on events.ccc.de',
        href: 'https://events.ccc.de/congress/2025/hub/en/event/detail/disarray-desnarler-diy-macropad_uogd',
      },
      { label: 'Project on Hackaday', href: 'https://hackaday.io/project/204536-disarray-desnarler' },
      { label: 'Build & code docs on GitHub', href: 'https://github.com/ZenVega/disarray_desnarler_docs' },
    ],
  },
  {
    title: 'Satisfying-Senseless-Sonic Add-On (SSSAO)',
    event: 'Hackaday Europe 2025',
    date: '15 March 2025',
    location: 'MotionLab, Berlin',
    cohosts: ['Graham Booth'],
    description: [
      'Build a noise-making device on the I2C proto-petal badge add-on from the Hackaday swag bag, and get to grips with low-cost open-hardware RISC-V microcontrollers along the way.',
      'Participants solder a motor circuit to their proto petal, add sonically resonating items for the motor to actuate, program the onboard CH32V003 microcontroller using cnlohr\'s ch32v003fun library, then join the badge orchestra — with a Pico rhythmically sequencing up to six add-ons.',
    ],
    links: [{ label: 'Workshop on hackaday.io', href: 'https://hackaday.io/europe2025#workshops' }],
  },
  {
    title: 'Learn to Solder — Build Your Mechanical Keyboard',
    event: 'FabLabNK',
    description: ['A soldering workshop where participants build their own mechanical keyboard.'],
  },
  {
    title: 'Learn 3D Modelling with FreeCAD',
    event: 'FabLabNK',
    description: ['An introduction to 3D modelling with the open-source CAD software FreeCAD.'],
  },
]
