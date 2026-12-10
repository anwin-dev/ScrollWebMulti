import './scroll.css';

export const metadata = {
  title: 'Retail Daddy — Every bill, beautifully handled',
  description: 'Retail Daddy is GST billing and POS software for Indian retail — from one kirana counter to a whole chain.',
};

// Runs before the page paints: hides hero copy until the 3D intro finishes (failsafe reveal after 8s)
const preScript = `
  document.documentElement.classList.add('pre');
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);
  setTimeout(() => document.documentElement.classList.remove('pre'), 8000);
`;

export default function ScrollLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
