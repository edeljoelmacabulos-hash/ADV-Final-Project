
import "./globals.css";

export const metadata = {
  title: "GEEZ | Gen Z Fashion",
  description: "Discover timeless fashion at GEEZ Clothing Store.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
