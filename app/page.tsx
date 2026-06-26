import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import ShopMap from "@/components/ShopMap";
import { getFeaturedProducts } from "@/lib/products";
import { SHOP_INFO } from "@/lib/types";

const expertise = [
  {
    title: "Expert Support",
    description:
      "Guidance for student projects, industrial components, and the right parts for your application.",
    icon: "🎧",
  },
  {
    title: "Quality Guaranteed",
    description:
      "Trusted distributor of trainer kits, project kits, and electrical instruments since 2005.",
    icon: "🛡️",
  },
  {
    title: "Fast Delivery",
    description:
      "Serving Madurai and Tamil Nadu with readily available stock for common components and kits.",
    icon: "🚚",
  },
];

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            alt="Electronics workbench with tools and components"
            className="object-cover"
            fill
            priority
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1600&q=80"
          />
          <div className="absolute inset-0 bg-primary/70" />
        </div>

        <div className="container-main relative flex min-h-[520px] flex-col justify-center py-16 text-white">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
            Established {SHOP_INFO.established} · {SHOP_INFO.location}
          </p>
          <h1 className="mt-4 max-w-3xl font-headline text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            {SHOP_INFO.tagline}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/85">
            {SHOP_INFO.about}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link className="btn-primary" href="/products">
              Shop Now
              <span aria-hidden="true">→</span>
            </Link>
            <Link className="btn-secondary border-white text-white hover:bg-white/10" href="/products">
              View Products
            </Link>
          </div>
        </div>
      </section>

      <section className="container-main py-section-xl">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold text-primary">
            Our Expertise
          </h2>
          <p className="mt-3 text-on-surface-variant">
            Built on trust and technical excellence
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {expertise.map((item) => (
            <article key={item.title} className="card p-6 text-center shadow-card">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-secondary-container text-2xl">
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
      </section>

      <section className="bg-surface-container-low py-section-xl">
        <div className="container-main">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-headline text-3xl font-bold text-primary">
                Top Picks
              </h2>
              <p className="mt-2 text-on-surface-variant">
                Popular components for projects and prototyping
              </p>
            </div>
            <Link
              className="text-sm font-semibold text-accent transition hover:underline"
              href="/products"
            >
              View all products →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                badge={index === 0 ? "Best Seller" : undefined}
                product={product}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="container-main py-section-xl">
        <div className="card mx-auto max-w-3xl p-8 text-center shadow-card md:p-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent/10 text-2xl">
            ✉️
          </div>
          <h2 className="mt-4 font-headline text-3xl font-bold text-primary">
            Stay Powered Up
          </h2>
          <p className="mt-3 text-on-surface-variant">
            Get updates on new arrivals, project kits, and component availability.
          </p>
          <form
            action="#"
            className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <input
              aria-label="Email address"
              className="flex-1 rounded border border-outline-variant px-4 py-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
              placeholder="Enter your email address"
              type="email"
            />
            <button className="btn-primary" type="submit">
              Subscribe
            </button>
          </form>
          <p className="mt-4 text-xs text-on-surface-variant">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </section>

      <section className="container-main py-section-xl">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold text-primary">
            Find Us
          </h2>
          <p className="mt-3 text-on-surface-variant">
            Visit Anand Electronics in Madurai, Tamil Nadu
          </p>
          <p className="mt-1 text-sm text-on-surface-variant">
            📍 {SHOP_INFO.name}, {SHOP_INFO.location} · 📞 {SHOP_INFO.phone}
          </p>
        </div>
        <div className="mt-8">
          <ShopMap />
        </div>
      </section>
    </>
  );
}
