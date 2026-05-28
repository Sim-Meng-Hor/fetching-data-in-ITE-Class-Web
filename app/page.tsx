import {Navbar} from "@/components/ui/resizable-navbar";
import NavbarPage from "@/app/navbar-component-01/page";

export default function Home() {
  return (
      <>
          <header className="sticky top-0 z-50">
              <NavbarPage/>
          </header>
      </>
  );
}
