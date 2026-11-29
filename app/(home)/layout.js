// Оболонка для головної адреси /autoplik/ (тільки вибір мови)
import '../fonts';
import '../globals.css';

export const metadata = {
  title: 'Autoplik',
  robots: { index: false, follow: false },
};

export default function HomeLayout({ children }) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  );
}
