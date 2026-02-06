import './globals.css';
import { Manrope, Sora } from 'next/font/google';

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap'
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap'
});

export const metadata = {
  title: 'Soushiant Asadi — AI Automation Consultant',
  description:
    'Automate your business and scale your impact with practical AI systems that save time and boost ROI.'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${sora.variable} ${manrope.variable}`}>
        {children}
      </body>
    </html>
  );
}
