import './globals.css';
import Chrome from '../components/Chrome';
import ParticleField from '../components/ParticleField';

export const metadata = {
  title: { default: 'Om Patil — AI/ML Engineer & Full-Stack Developer', template: '%s — Om Patil' },
  description: 'Portfolio of Om K. Patil: AI/ML engineer and full-stack developer from Pune. Space-HAR (SIH 2026 winner), UrbanPlanAI, CampusFlow, agentic RAG, certificates and more.',
  openGraph: { title: 'Om Patil — AI/ML Engineer & Full-Stack Developer', description: 'ML systems, agentic AI, computer vision and full-stack products.', type: 'website' },
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body>
        <ParticleField />
        <Chrome>{children}</Chrome>
      </body>
    </html>
  );
}
