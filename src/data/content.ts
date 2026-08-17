export type DanceStyle = {
  slug: string
  name: string
  description: string
  level: string
  image: string
}

export const danceStyles: DanceStyle[] = [
  {
    slug: 'girly',
    name: 'Girly',
    description:
      'Expressive, feminine choreography built on musicality, attitude and control.',
    level: 'All levels',
    image: '/images/style-girly.jpg',
  },
  {
    slug: 'jazz-funk',
    name: 'Jazz Funk',
    description:
      'Sharp, punchy technique layered with performance-ready style and groove.',
    level: 'Beginner friendly',
    image: '/images/style-jazzfunk.jpg',
  },
  {
    slug: 'hip-hop',
    name: 'Hip-Hop',
    description:
      'Foundational grooves and full-crew choreo rooted in street dance culture.',
    level: 'All levels',
    image: '/images/style-hiphop.jpg',
  },
  {
    slug: 'high-heels',
    name: 'High Heels',
    description:
      'Confidence, isolation and sharp lines — dance in heels, for every body.',
    level: 'Intermediate',
    image: '/images/style-heels.jpg',
  },
  {
    slug: 'contemporary',
    name: 'Contemporary',
    description:
      'Fluid, emotive movement that connects technique with storytelling.',
    level: 'All levels',
    image: '/images/style-contemporary.jpg',
  },
  {
    slug: 'k-pop',
    name: 'K-Pop',
    description:
      'Tight, synchronized group routines inspired by your favorite idol stages.',
    level: 'Beginner friendly',
    image: '/images/style-kpop.jpg',
  },
]

export type Instructor = {
  name: string
  style: string
  image: string
}

export const instructors: Instructor[] = [
  { name: 'Arina', style: 'Girly', image: '/images/style-girly.jpg' },
  { name: 'Sabina', style: 'Jazz Funk', image: '/images/style-jazzfunk.jpg' },
  { name: 'Mariya', style: 'High Heels', image: '/images/style-heels.jpg' },
  { name: 'Amaliya', style: 'Hip-Hop', image: '/images/style-hiphop.jpg' },
  { name: 'Yulya', style: 'Hip-Hop', image: '/images/style-kpop.jpg' },
]

export type ScheduleRow = {
  style: string
  instructor: string
  day: string
  time: string
  level: string
}

export const schedule: ScheduleRow[] = [
  { style: 'Jazz Funk', instructor: 'Sabina', day: 'Monday', time: '19:00', level: 'Beginner' },
  { style: 'Hip-Hop', instructor: 'Amaliya', day: 'Monday', time: '20:15', level: 'All levels' },
  { style: 'Girly', instructor: 'Arina', day: 'Tuesday', time: '18:30', level: 'All levels' },
  { style: 'High Heels', instructor: 'Mariya', day: 'Tuesday', time: '20:00', level: 'Intermediate' },
  { style: 'Hip-Hop', instructor: 'Yulya', day: 'Wednesday', time: '19:00', level: 'Beginner' },
  { style: 'Contemporary', instructor: 'Arina', day: 'Thursday', time: '18:30', level: 'All levels' },
  { style: 'Jazz Funk', instructor: 'Sabina', day: 'Thursday', time: '20:00', level: 'All levels' },
  { style: 'K-Pop', instructor: 'Amaliya', day: 'Friday', time: '19:00', level: 'Beginner' },
  { style: 'High Heels', instructor: 'Mariya', day: 'Saturday', time: '13:00', level: 'All levels' },
  { style: 'Hip-Hop', instructor: 'Yulya', day: 'Saturday', time: '15:00', level: 'All levels' },
]

export const galleryImages: { src: string; alt: string; span?: 'tall' | 'wide'; mute?: boolean }[] = [
  { src: '/images/hero-breakdance.jpg', alt: 'Breaking battle under stage lights', span: 'wide' },
  { src: '/images/gallery-twirl-bw.jpg', alt: 'Dancer mid-turn, black and white', span: 'tall' },
  { src: '/images/style-jazzfunk.jpg', alt: 'Jazz Funk performance pose' },
  { src: '/images/gallery-studio-group.jpg', alt: 'Crew rehearsing in the studio' },
  { src: '/images/gallery-ballet-dress.jpg', alt: 'Contemporary dancer, dramatic line', span: 'tall' },
  { src: '/images/style-hiphop.jpg', alt: 'Hip-Hop crew on stage' },
  { src: '/images/gallery-red-jump.jpg', alt: 'Dancer captured mid-jump' },
  { src: '/images/gallery-mirror-class.jpg', alt: 'Group class in front of the mirror', span: 'wide', mute: true },
  { src: '/images/style-kpop.jpg', alt: 'K-Pop group choreography' },
]

export type Testimonial = {
  quote: string
  name: string
  detail: string
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'Demo testimonial — I walked in knowing nothing about Jazz Funk and left obsessed. The energy in the room is unreal.',
    name: 'Student, demo content',
    detail: 'Jazz Funk',
  },
  {
    quote:
      'Demo testimonial — the instructors actually break things down instead of just expecting you to keep up. Beginner-friendly in the best way.',
    name: 'Student, demo content',
    detail: 'Hip-Hop',
  },
  {
    quote:
      'Demo testimonial — High Heels class rebuilt my confidence completely. Never thought I would be the one performing.',
    name: 'Student, demo content',
    detail: 'High Heels',
  },
]

export const navLinks = [
  { label: 'Classes', href: '#styles' },
  { label: 'About', href: '#about' },
  { label: 'Instructors', href: '#instructors' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export const studioInfo = {
  city: 'Almaty, Kazakhstan',
  instagramHandle: '@dancestudiofocus',
  instagramUrl: 'https://www.instagram.com/dancestudiofocus/',
  whatsappUrl: 'https://wa.me/77000000000',
  whatsappDisplay: '+7 700 000 00 00',
}
