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
      <Image src={asset("/logo.png")} width={38} height={38} alt="" loading="eager" />
      {hero.name}
    </a>
    <Links />
    <details><summary>Menu <span aria-hidden="true" /></summary><Links mobile /></details>
  </div></header>;
}
