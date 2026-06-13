import "./globals.css";

export const metadata = {
  title: "Ese Imperial Homes & Apartments",
  description: "Luxury short-let apartments in Lagos, Nigeria.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
