import Reveal from "./Reveal";
import PricingTiers from "./marketing/PricingTiers";

// Three real tiers spanning the agency's actual range (small fixed-scope
// work up through open-ended custom engagements) — replaces the old
// 2-card layout that showed fixed $2,999/$3,999 prices while the
// project-inquiry form implied a $25k+ minimum. See CLAUDE.md: numbers
// here are reasonable market rates, not invented stats/results.
const tiers = [
  {
    name: "Fixed-Scope",
    price: "From $500",
    priceNote: "small, well-defined work",
    included: [
      "Landing pages, single features, integrations",
      "Fixed price, agreed before we start",
      "Typically 1-2 weeks",
    ],
    cta: { label: "Start a project", to: "/start-a-project" },
  },
  {
    name: "Standard Project",
    price: "$3,000 – $15,000",
    priceNote: "most client work",
    included: [
      "Full websites, MVPs, multi-feature builds",
      "Dedicated developer, weekly check-ins",
      "Typically 3-8 weeks",
    ],
    cta: { label: "Start a project", to: "/start-a-project" },
    mostPicked: true,
  },
  {
    name: "Custom / Enterprise",
    price: "Custom quote",
    priceNote: "$15,000+, no ceiling",
    included: [
      "Dedicated team, ongoing engineering",
      "Complex integrations, long-term partnerships",
      "Scoped together on a discovery call",
    ],
    cta: { label: "Book a call", to: "/contact" },
  },
];

const Pricing = () => (
  <Reveal as="section" id="pricing" className="relative bg-background-soft overflow-hidden grain">
    <div className="absolute inset-0 dot-grid-strong opacity-60 pointer-events-none" />
    <div
      className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
      style={{ background: "radial-gradient(circle, hsl(var(--accent-blue-tint) / 0.5) 0%, transparent 70%)" }}
    />
    <div className="container-tight relative pt-24 md:pt-[120px]">
      <div className="text-center mb-4 reveal-child">
        <div className="label-eyebrow mb-6 justify-center" style={{ display: "inline-flex" }}>Pricing</div>
        <h2 className="display text-[34px] md:text-[48px] lg:text-[64px] font-bold leading-[1.05] mb-6">
          The right <span className="squiggle" style={{ color: "hsl(var(--accent-blue-ink))" }}>plan</span> for your project.
        </h2>
        <p className="text-muted-foreground">
          From a $500 fixed-scope fix to an open-ended enterprise build — no project is too small or too big to scope.
        </p>
      </div>
    </div>
    <div className="-mt-16 md:-mt-20">
      <PricingTiers heading="" tiers={tiers} />
    </div>
  </Reveal>
);

export default Pricing;
