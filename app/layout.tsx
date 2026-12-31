import { Instrument_Sans, Newsreader } from "next/font/google";
import "./globals.css";

const display = Newsreader({
  subsets: ["latin"], weight: ["400", "500"], style: ["normal","italic"], variable: "--news"
});
const body = Instrument_Sans({
  subsets: ["latin"], weight: ["400", "500", "600"], variable: "--instrument"
});

const title = "Guna Swaroop";
const description = "Portfolio of Guna Swaroop, Salesforce Developer at Deloitte, with a background in Java, Python and full-stack development.";
const url = "https://gn-sr.github.io/Portfolio/";
export const metadata = {
  title, description, metadataBase: new URL(url),
  alternates: {canonical: url},
  openGraph: {type: "website", title, description, url, images: [url+"logo.png"]},
  twitter: {card: "summary", title, description, images: [url+"logo.png"]},
};

export default function Layout({children}: {children: React.ReactNode}) {
  return <html lang="en" className={display.variable+" "+body.variable}>
    <body id="top">{children}</body>
  </html>;
}
