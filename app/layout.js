import './styles/main.scss';

export const metadata = {
  title: 'Kartike Yadav — Computer Science / Creative Technology',
  description: 'Portfolio of Kartike Yadav, B.Tech Computer Science and Engineering student at Bennett University exploring Python, AI, Data Science and Web Development.',
  openGraph: { title: 'Kartike Yadav — Portfolio', description: 'Exploring Technology. Building Ideas. Creating Possibilities.', type: 'website', images: ['/images/hero.webp'] },
};
export const viewport = { themeColor: '#050607' };

const jsonLd = { '@context': 'https://schema.org', '@type': 'Person', name: 'Kartike Yadav', alumniOf: { '@type': 'CollegeOrUniversity', name: 'Bennett University' }, knowsAbout: ['Python', 'Artificial Intelligence', 'Data Science', 'Web Development'], sameAs: ['https://github.com/kartike-yadav', 'https://www.linkedin.com/in/kartikeyadav/', 'https://www.instagram.com/kartikeonly/'] };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono&family=Space+Grotesk:wght@400;500;700&display=swap" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
