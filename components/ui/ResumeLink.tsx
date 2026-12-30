import { asset } from "@/lib/asset";

export default function ResumeLink({compact=false}) {
  return <a className="resume" href={asset("/resume/GunaSwaroop.pdf")} download="GunaSwaroop.pdf">
    {compact ? "Résumé" : "Download résumé"}
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M12 3v13m-5-5 5 5 5-5M4 15v5h16v-5"/>
    </svg>
  </a>;
}
