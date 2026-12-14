import "./globals.css";

export const metadata = {
  title: "Sheggar Wheels",
  description: "Find and rent cars in Addis Ababa.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}