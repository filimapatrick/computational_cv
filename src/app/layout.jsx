import "./globals.css";
import ClientLayout from "./client-layout";


import { identity, leadership } from '../data/identity';

const title = 'Patrick Filima | ' + identity;
const description = 'Patrick Filima leads teams developing neuroimaging infrastructure and training researchers across Africa. His research examines brain structure and clinical MRI data in Nigeria.';

export const metadata = {
  title,
  description,
  keywords: "Patrick Filima, " + leadership + ", Computational Neuroscience, Neuroinformatics, Brainlife.io, UT Austin, Oxford, React, Next.js, Python, BIDS, FAIR data, Scientific Computing",
  authors: [{ name: "Patrick Filima" }],
  creator: "Patrick Filima",
  publisher: "Patrick Filima",
  metadataBase: new URL('https://filimapatrick.com'),
  icons: {
    icon: '/patrick.jpeg',
    shortcut: '/patrick.jpeg',
    apple: '/patrick.jpeg',
  },
  openGraph: {
    title,
    description,
    url: "https://filimapatrick.com",
    siteName: "Patrick Filima Portfolio",
    images: [
      {
        url: "/patrick.jpeg",
        width: 800,
        height: 600,
        alt: "Patrick Filima",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/patrick.jpeg"],
    creator: "@patrickfilima",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}