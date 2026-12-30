import Image from "next/image";
import {profiles,socialSubtitle} from "@/content/portfolio";
import {asset} from "@/lib/asset";

export default function Social() {
  return <section className="social">
    <h2>Social Profiles</h2><p>{socialSubtitle}</p>
    {profiles.map(profile => <a href={profile.link} key={profile.id}>
      <Image src={asset(profile.image)} alt="" width={32} height={32} />
      {profile.testimonial}<span aria-hidden="true">↗</span>
    </a>)}
  </section>;
}
