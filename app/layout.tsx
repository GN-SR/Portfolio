import { Instrument_Sans, Newsreader } from "next/font/google";
import "./globals.css";

const display = Newsreader({
  subsets: ["latin"], weight: ["400", "500"], style: ["normal","italic"], variable: "--news"
});
const body = Instrument_Sans({
  subsets: ["latin"], weight: ["400", "500", "600"], variable: "--instrument"
});

export const metadata = {title: "Guna Swaroop"};

export default function Layout({children}: {children: React.ReactNode}) {
  return <html lang="en" className={display.variable+" "+body.variable}>
    <body>{children}</body>
  </html>;
}
