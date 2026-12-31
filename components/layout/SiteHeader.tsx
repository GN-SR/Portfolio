import MobileNav from "./MobileNav";
import Image from "next/image";
import { asset } from "@/lib/asset";
import { hero, navigation } from "@/content/portfolio";
import ResumeLink from "../ui/ResumeLink";

function Links({mobile = false}) {
  return <nav aria-label="Main">
    {navigation.map(([name,id]) => <a key={id} href={"#"+id}>{name}</a>)}
    <ResumeLink compact={!mobile} />
  </nav>;
}

export default function SiteHeader() {
  return <header id="top"><div className="wrap bar">
    <a className="brand" href="#top">
      <Image src={asset("/brand.webp")} width={38} height={38} alt="" loading="eager" />
      {hero.name}
    </a>
    <Links />
    <MobileNav><Links mobile /></MobileNav>
  </div><span aria-hidden="true" className="scroll-progress" /></header>;
}
