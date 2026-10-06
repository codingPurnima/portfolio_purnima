import type { Metadata } from "next";
import "./globals.css";

// Removed Google Font imports to avoid network fetch during offline build.
// Using system default fonts.

export const metadata: Metadata = {
  title: "Purnima Pandey — Software Developer",
  description:
    "Software developer building practical mobile and backend systems. Experienced in Flutter, FastAPI, PostgreSQL, and Spring Boot.",
  keywords: [
    "Purnima Pandey",
    "Software Developer",
    "Flutter",
    "FastAPI",
    "Spring Boot",
    "PostgreSQL",
    "Mobile Developer",
    "Backend Developer",
  ],
  authors: [{ name: "Purnima Pandey" }],
  openGraph: {
    title: "Purnima Pandey — Software Developer",
    description:
      "Software developer building practical mobile and backend systems. Experienced in Flutter, FastAPI, PostgreSQL, and Spring Boot.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const storedTheme = localStorage.getItem('theme');
                if (storedTheme === 'dark') {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (_) {}
            `,
          }}
        />
        <noscript>
          <style>{`
            [class*="translate-x-"], [class*="-translate-x-"], [class*="opacity-0"] {
              transform: none !important;
              opacity: 1 !important;
            }
          `}</style>
        </noscript>
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
