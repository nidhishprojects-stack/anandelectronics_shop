import Link from "next/link";

const footerLinks = [
  { href: "/support", label: "Contact Us" },
  { href: "/products", label: "Shop" },
  { href: "/support", label: "About Us" },
  { href: "/cart", label: "Cart" },
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-primary text-white">
      <div className="container-main flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-headline text-xl font-bold">Anand Electronics</p>
          <p className="mt-2 text-sm text-white/70">
            © {new Date().getFullYear()} Anand Electronics. All rights reserved.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
          {footerLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="transition hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
