import Skills from "@/components/Skills";
import ThemeToggle from "@/components/ThemeToggle";
import EcoLogo from "@/components/EcoLogo";
import VisitorGuide from "@/components/VisitorGuide";
import RoomMenu from "@/components/RoomMenu";
import MapSheet from "@/components/MapSheet";

export default function Header() {
  return (
    <header data-sketch="<Header />" className="pre-anim fixed inset-x-0 top-0 z-50 bg-plaster">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4 sm:px-12">
        <EcoLogo />
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest sm:gap-4">
          <RoomMenu />
          <MapSheet />
          <ThemeToggle />
          <VisitorGuide />
        </div>
      </div>
      <div className="border-t-4 border-ink">
        <Skills />
      </div>
    </header>
  );
}
