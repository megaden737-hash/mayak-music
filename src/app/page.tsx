import { NightHome } from "@/components/home/NightHome";
import { AgencyHome } from "@/components/home/AgencyHome";
import { Faq } from "@/components/home/Faq";

export default function HomePage() {
  return (
    <>
      <div className="only-moscow">
        <NightHome />
        <Faq />
      </div>
      <div className="only-world">
        <AgencyHome />
      </div>
    </>
  );
}
