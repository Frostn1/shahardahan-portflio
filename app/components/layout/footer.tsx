import Link from "next/link";
import { getDictionary } from "@/lib/get-dictionary";

const Footer = ({
  dictionary,
}: {
  dictionary: Awaited<ReturnType<typeof getDictionary>>["main"]["footer"];
}) => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <strong>{dictionary.brand}</strong>
          <span>{dictionary.tagline}</span>
        </div>
        <nav className="footer-links">
          <Link href="#about">{dictionary.about}</Link>
          <Link href="#offer">{dictionary.offer}</Link>
          <Link href="#common-questions">{dictionary.faq}</Link>
          <Link href="#contact">{dictionary.contactLink}</Link>
        </nav>
        <div className="footer-meta">
          <span>{dictionary.text}</span>
          <Link href="/accessibility">{dictionary.accessibility}</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
