import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, MapPin, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import MobileCallBar from "@/components/MobileCallBar";
import data from "@/data/seo-pages.json";

type Item = { title: string; description: string };
type Section = { heading: string; body: string[] };
type Faq = { q: string; a: string };
type Page = {
  path: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  itemsTitle: string;
  items: Item[];
  sections: Section[];
  areasTitle: string;
  areas: string[];
  faqs: Faq[];
  serviceType: string;
  areaServed: string;
};

const site = data.site;

const setMeta = (selector: string, attr: string, value: string) => {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, value);
};

// One template for every service and suburb page, so each page shares the
// site's header, footer, contact form and styling.
const SeoPage = ({ path }: { path: string }) => {
  const page = (data.pages as Page[]).find((p) => p.path === path) as Page;

  useEffect(() => {
    document.title = page.title;
    setMeta('meta[name="description"]', "content", page.description);
    setMeta('link[rel="canonical"]', "href", `${site.origin}${page.path}`);
    setMeta('meta[property="og:title"]', "content", page.title);
    setMeta('meta[property="og:description"]', "content", page.description);
    setMeta('meta[property="og:url"]', "content", `${site.origin}${page.path}`);
    window.scrollTo(0, 0);
  }, [page]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: page.serviceType,
    name: page.h1,
    description: page.description,
    url: `${site.origin}${page.path}`,
    areaServed: { "@type": "Place", name: page.areaServed },
    provider: {
      "@type": "LocalBusiness",
      name: site.name,
      telephone: site.tel,
      url: `${site.origin}/`,
      address: { "@type": "PostalAddress", addressCountry: "AU", ...site.address },
    },
  };

  const related = (data.pages as Page[]).filter((p) => p.path !== page.path);

  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <section className="bg-primary text-primary-foreground pt-32 pb-16 md:pt-40 md:pb-20">
          <div className="container-custom px-5 md:px-8">
            <nav className="text-sm opacity-80 mb-5" aria-label="Breadcrumb">
              <Link to="/" className="hover:underline">Home</Link>
              <span className="mx-2">/</span>
              <span>{page.eyebrow}</span>
            </nav>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight max-w-4xl">{page.h1}</h1>
            <p className="mt-5 text-lg md:text-xl opacity-90 max-w-3xl">{page.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`tel:${site.tel}`}
                className="inline-flex items-center gap-2 rounded-md bg-accent text-accent-foreground px-6 py-3 font-semibold hover:opacity-90 transition"
              >
                <Phone className="w-5 h-5" /> Call {site.phone}
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md border border-current px-6 py-3 font-semibold hover:opacity-90 transition"
              >
                Get a Free Quote <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-custom px-5 md:px-8">
            <h2 className="text-2xl md:text-4xl font-bold text-foreground mb-8">{page.itemsTitle}</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {page.items.map((item) => (
                <div key={item.title} className="rounded-xl border border-border bg-card p-6 shadow-sm">
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 mt-1 shrink-0 text-primary" />
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                      <p className="mt-2 text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {page.sections.length > 0 && (
          <section className="section-padding bg-muted/40">
            <div className="container-custom px-5 md:px-8 max-w-4xl">
              {page.sections.map((s) => (
                <div key={s.heading} className="mb-10 last:mb-0">
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">{s.heading}</h2>
                  {s.body.map((para, i) => (
                    <p key={i} className="text-muted-foreground text-lg leading-relaxed mb-4 last:mb-0">
                      {para}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </section>
        )}

        {page.areas.length > 0 && (
          <section className="section-padding">
            <div className="container-custom px-5 md:px-8">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">{page.areasTitle}</h2>
              <ul className="flex flex-wrap gap-3">
                {page.areas.map((a) => (
                  <li key={a} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-foreground">
                    <MapPin className="w-4 h-4 text-primary" /> {a}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {page.faqs.length > 0 && (
          <section className="section-padding bg-muted/40">
            <div className="container-custom px-5 md:px-8 max-w-4xl">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">Common Questions</h2>
              <div className="space-y-4">
                {page.faqs.map((f) => (
                  <details key={f.q} className="rounded-lg border border-border bg-card p-5">
                    <summary className="cursor-pointer font-semibold text-foreground">{f.q}</summary>
                    <p className="mt-3 text-muted-foreground">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className="section-padding">
            <div className="container-custom px-5 md:px-8">
              <h2 className="text-xl md:text-2xl font-bold text-foreground mb-4">More From {site.name}</h2>
              <ul className="flex flex-wrap gap-x-6 gap-y-3">
                <li>
                  <Link to="/" className="text-primary font-medium hover:underline">Home</Link>
                </li>
                {related.map((p) => (
                  <li key={p.path}>
                    <Link to={p.path} className="text-primary font-medium hover:underline">{p.eyebrow}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <Contact />
      </main>
      <Footer />
      <MobileCallBar />
    </div>
  );
};

export default SeoPage;
