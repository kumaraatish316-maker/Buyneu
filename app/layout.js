
import "./globals.css";

export const metadata = {
  title: "Buyneu",
  description: "Buyneu - Multi-store Shopping Platform"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
