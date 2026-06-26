import Image from "next/image";
import Link from "next/link";
import { SHOP_INFO } from "@/lib/types";

const standards = [
  {
    title: "Established 2005",
    description:
      "Serving Madurai and Tamil Nadu with industrial electronics and student project kits for nearly two decades.",
    icon: "🏭",
  },
  {
    title: "GST Registered",
    description:
      "A trusted retailer with statutory compliance and reliable sourcing for components and instruments.",
    icon: "✅",
  },
  {
    title: "Tamil Nadu Distributor",
    description:
      "Wide range of embedded sensors, development boards, tools, and project kits readily available.",
    icon: "🎖️",
  },
];

export default function SupportPage() {
  const whatsappUrl = `https://wa.me/919842038051?text=${encodeURIComponent(
    "Hello Anand Electronics, I need support with a product enquiry."
  )}`;

  return (
    <>
      <section className="container-main grid gap-10 py-section-xl lg:grid-cols-2 lg:items-center">
        <div>
          <h1 className="font-headline text-4xl font-bold text-primary">
            Our Professional Promise
          </h1>
          <p className="mt-6 text-lg leading-8 text-on-surface-variant">
            {SHOP_INFO.about} We help students, hobbyists, and industry customers
            find the right components with dependable service and practical guidance.
          </p>
        </div>

        <div className="relative min-h-[320px] overflow-hidden rounded-xl">
          <Image
            alt="Electronics laboratory workbench"
            className="object-cover"
            fill
            src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80"
          />
        </div>
      </section>

      <section className="bg-surface-container-low py-section-xl">
        <div className="container-main text-center">
          <h2 className="font-headline text-3xl font-bold text-primary">
            Meet the Standards
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-on-surface-variant">
            Built on trust, technical knowledge, and consistent availability of
            project and industrial electronics.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {standards.map((item) => (
              <article key={item.title} className="card p-6 text-left">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-xl">
                  {item.icon}
                </div>
                <h3 className="mt-4 font-headline text-xl font-semibold text-primary">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-on-surface-variant">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-main grid gap-10 py-section-xl lg:grid-cols-2 lg:items-start">
        <div>
          <h2 className="font-headline text-3xl font-bold text-primary">
            Our Store — Madurai
          </h2>
          <p className="mt-3 text-on-surface-variant">
            Visit us or reach out for product availability, project kit guidance,
            and bulk enquiries.
          </p>

          <div className="mt-8 space-y-6">
            <ContactRow
              icon="📍"
              label="Address"
              value={`${SHOP_INFO.name}, ${SHOP_INFO.location}`}
            />
            <ContactRow
              icon="📞"
              label="Phone"
              value={`${SHOP_INFO.phone} · Mon–Sat, 9:30 AM – 7:30 PM`}
            />
            <ContactRow icon="✉️" label="Email" value={SHOP_INFO.email} />
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <a className="btn-primary" href={whatsappUrl} rel="noreferrer" target="_blank">
              Contact Support
            </a>
            <Link className="btn-secondary" href="/products">
              Browse Products
            </Link>
          </div>
        </div>

        <div className="card overflow-hidden p-4">
          <div className="relative min-h-[320px] overflow-hidden rounded-lg bg-[linear-gradient(135deg,#eef6f6_0%,#ffffff_45%,#edf2f7_100%)]">
            <svg
              aria-label="Stylized map showing Anand Electronics in Madurai"
              className="h-full w-full"
              viewBox="0 0 600 400"
            >
              <path d="M40 120H560" stroke="#cbd5e0" strokeWidth="8" />
              <path d="M40 220H560" stroke="#2c7a7b" strokeWidth="10" />
              <path d="M40 320H560" stroke="#718096" strokeWidth="8" />
              <path d="M120 40V360" stroke="#cbd5e0" strokeWidth="8" />
              <path d="M300 40V360" stroke="#718096" strokeWidth="8" />
              <path d="M480 40V360" stroke="#cbd5e0" strokeWidth="8" />
              <circle cx="300" cy="220" fill="#1a202c" r="28" />
              <circle cx="300" cy="220" fill="#ffffff" r="10" />
              <text fill="#1a202c" fontSize="18" fontWeight="700" x="250" y="170">
                HEADQUARTERS
              </text>
              <text fill="#718096" fontSize="14" x="250" y="280">
                MADURAI
              </text>
            </svg>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactRow({
  icon,
  label,
  value,
}: {
  icon: string;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-low text-lg">
        {icon}
      </div>
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-on-surface-variant">
          {label}
        </p>
        <p className="mt-1 text-base text-primary">{value}</p>
      </div>
    </div>
  );
}
