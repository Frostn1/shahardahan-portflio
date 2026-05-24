import { getDictionary } from "@/lib/get-dictionary";
import SiteLogo from "@/[lang]/assets/logo.png";
import Link from "next/link";
import React from "react";
import { LanguageSwitcher } from "../ui/locale-switcher";
import { MobileMenu } from "../ui/mobile-menu";
import { panels } from "./panels";

const Navbar = ({
  dictionary,
}: {
  dictionary: Awaited<ReturnType<typeof getDictionary>>["navbar"];
}) => {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link
          aria-label={dictionary.homeAriaLabel}
          accessKey="z"
          href="#home"
          className="brand"
        >
          <span className="brand-mark" aria-hidden="true">
            <img
              src={SiteLogo.src}
              alt=""
              className="h-7 w-7 object-contain"
            />
          </span>
          <span className="brand-text">
            <strong>{dictionary.title.split("|")[0]?.trim()}</strong>
            <span>
              {dictionary.title.split("|")[1]?.trim() ||
                dictionary.homeAriaLabel}
            </span>
          </span>
        </Link>

        <nav className="topnav">
          {panels
            .filter(({ id }) => id !== "home" && id !== "contact")
            .map(({ name, id }: { name: string; id: string }) => (
              <Link key={id} href={`#${id}`}>
                {dictionary[name as keyof typeof dictionary]}
              </Link>
            ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="#contact" className="topbar-cta hidden sm:inline-flex">
            {dictionary.contact}
          </Link>
          <div className="hidden md:block">
            <LanguageSwitcher />
          </div>
          <MobileMenu dictionary={dictionary} />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
