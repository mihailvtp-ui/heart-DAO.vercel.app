import './globals.css';
import Providers from './providers';

export const metadata = {
  title: 'Heart of Earth DAO',
  description: 'Building the Future of Sustainable Innovation — Invest, Govern, and Grow with $HEART.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
