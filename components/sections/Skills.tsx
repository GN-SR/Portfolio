import Image from "next/image";
import {skills} from "@/content/portfolio";
import {asset} from "@/lib/asset";

export default function Skills() {
  return <section id="skills"><h2>Skills</h2>
    {skills.map(group => <div className="skill" key={group.label}>
      <h3>{group.label}</h3>
      <ul>{group.items.map(item => <li key={item.name}>
        {item.icon && <Image src={asset(item.icon)} alt="" width={21} height={21} />}
        {item.name}
      </li>)}</ul>
    </div>)}
  </section>;
}
