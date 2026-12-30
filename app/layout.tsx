import "./globals.css";

export const metadata = {title: "Guna Swaroop"};

export default function Layout({children}: {children: React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
