import Image from "next/image";
import {overview, roles} from "@/content/portfolio";
import {asset} from "@/lib/asset";

export default function Overview() {
  return <section id="about" className="split">
    <div><p className="label">Introduction</p><h2>Overview.</h2><p>{overview}</p></div>
    <ul className="roles">{roles.map(([name,path]) =>
      <li key={name}><Image src={asset(path)} alt="" width={50} height={50} />{name}</li>
    )}</ul>
  </section>;
}
