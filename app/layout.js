import "./globals.css";

export const metadata = {
  title: 'Food Delivery',
  description: 'A food delivery demo: browse a menu, build a cart, check out with delivery and tax, then follow the order status.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
