import { ArrowRight } from "lucide-react";

const blogs = [
  {
    title: "5 Warning Signs You Need a Roof Replacement",
    description:
      "Learn the early signs of roof damage including leaks, missing shingles, and structural wear before small problems turn into expensive repairs.",
    link: "/blog/roof-replacement-signs",
  },
  {
    title: "Flat Roof vs Shingle Roof: Which Is Right for Your Home?",
    description:
      "Understand the pros, cons, and long-term durability differences between flat roofing systems and traditional asphalt shingles.",
    link: "/blog/flat-vs-shingle-roof",
  },
  {
    title: "How to Prepare Your Roof for Winter in New Jersey",
    description:
      "Cold weather can damage unprotected roofing systems. Discover expert tips to prevent ice dams, leaks, and storm-related issues.",
    link: "/blog/roof-winter-preparation",
  },
];

const HomeBlogs = () => {
  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Roofing Insights & Tips
          </h2>
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
            Gutama Home Improvement shares expert roofing advice, maintenance tips,
            and homeowner guides to help you protect your investment year-round.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <div
              key={index}
              className="group bg-muted/40 border border-border rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
            >
              <h3 className="font-heading text-xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                {blog.title}
              </h3>

              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {blog.description}
              </p>

              <a
                href={blog.link}
                className="inline-flex items-center gap-2 text-accent font-semibold text-sm uppercase tracking-wider hover:gap-3 transition-all"
              >
                Read More
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="/blog"
            className="inline-block bg-accent text-accent-foreground font-heading text-sm uppercase tracking-wider px-8 py-4 rounded-lg font-bold hover:brightness-110 transition-all shadow-cta"
          >
            View All Articles
          </a>
        </div>
      </div>
    </section>
  );
};

export default HomeBlogs;