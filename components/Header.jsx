"use client";

import Link from "next/link"
import { Button } from "./ui/button"
import { Nav } from "./Nav";
import MobileNav from "./MobileNav";
import Image from "next/image";
import LangToggle from "./LangToggle";
import { useLanguage } from "@/context/LanguageContext";

const Header = () => {
  const { t } = useLanguage();
  return(
  <header className="py-4 xl:py-6 text-black">
    <div className="container mx-auto flex justify-between items-center ">
        {/*Logo*/}
        <Link href="/">
            <span className="block text-4xL font-semibold">
            <Image
                            src="/assets/Logo.png"
                            alt="Ismail Bouaichi, home"
                            width={100}
                            height={100}
                            className="mx-auto"
                        />
            </span>
        </Link>
        {/*desktop nav */}
        <div className="hidden xl:flex items-center gap-8 ">
            <Nav />
            <LangToggle />
            <Link href="/contact">
                <Button className="hover:bg-[#E6D2C0] hover:text-accent">
                    {t("nav.hireMe")}
                </Button>
            </Link>
        </div>

        {/* mobile nav*/}

        <div className="xl:hidden">
           <MobileNav/>
        </div>
    </div>
  </header>
);
  
}
export default Header