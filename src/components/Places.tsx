import { MapPin } from "lucide-react";

const places = [
  "Newark, NJ",
  "Jersey City, NJ",
  "Paterson, NJ",
  "Elizabeth, NJ",
  "Edison, NJ",
  "Woodbridge, NJ",
  "Clifton, NJ",
  "Passaic, NJ",
];

const Places = () => {
  return (
    <section className="relative bg-gradient-to-b from-muted/40 to-muted py-20">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="max-w-2xl mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Areas We Serve
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Gutama Home Improvement proudly provides professional roofing and 
            construction services to homeowners and businesses across New Jersey. 
            We’re committed to delivering reliable workmanship and long-lasting results in every community we serve.
          </p>
        </div>

        {/* Places Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {places.map((place) => (
            <div
              key={place}
              className="group flex items-center gap-3 rounded-xl border border-border bg-background/80 backdrop-blur px-4 py-3 shadow-sm hover:shadow-md transition-all"
            >
              <div className="w-9 h-9 rounded-lg bg-accent/15 flex items-center justify-center group-hover:bg-accent/25 transition-colors">
                <MapPin className="w-4 h-4 text-accent" />
              </div>
              <span className="text-sm font-medium text-foreground">
                {place}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Places;