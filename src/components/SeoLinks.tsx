import { Link } from "react-router-dom";
import data from "@/data/seo-pages.json";

// Homepage links to each service and suburb page, so visitors and Google can find them.
const SeoLinks = () => (
  <section className="py-10 bg-muted/40 border-t border-border">
    <div className="container-custom px-5 md:px-8">
      <h2 className="text-xl md:text-2xl font-bold text-foreground mb-4">{data.linksTitle}</h2>
      <ul className="flex flex-wrap gap-x-6 gap-y-3">
        {data.pages.map((p) => (
          <li key={p.path}>
            <Link to={p.path} className="text-primary font-medium hover:underline">
              {p.eyebrow}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default SeoLinks;
