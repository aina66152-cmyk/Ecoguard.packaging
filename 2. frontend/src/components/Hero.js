import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight, Leaf } from "lucide-react";
import { HERO_IMAGES } from "../data/products";
import { CONTACT_PERSON, PHONE_DISPLAY } from "../lib/whatsapp";
import { EASE } from "./Reveal";

const FLOATS = [
  { key: "bento", src: HERO_IMAGES.bento, alt: "Floating bamboo-fibre bento box", className: "w-[52%] left-[12%] top-[16%] z-20", shape: "rounded-t-[999px] rounded-b-[1.5rem]", depth: 1.3, rot: 1.5, dur: 7 },
  { key: "bagasse", src: HERO_IMAGES.bagasse, alt: "Sugarcane bagasse takeaway container", className: "w-[30%] right-[3%] top-[3%] z-30", shape: "rounded-full", depth: 0.9, rot: -2, dur: 8.5 },
  { key: "honeycomb", src: HERO_IMAGES.honeycomb, alt: "Kraft honeycomb wrapping paper", className: "w-[35%] left-[-2%] bottom-[6%] z-30", shape: "rounded-[1.75rem]", depth: 1.1, rot: 2, dur: 9.5 },
  { key: "carrybag", src: HERO_IMAGES.carrybag, alt: "Biodegradable carry bag", className: "w-[25%] right-[6%] bottom-[13%] z-10", shape: "rounded-t-[999px] rounded-b-[1rem]", depth: 0.7, rot: -1.5, dur: 7.8 },
];

const FloatObject = ({ f, mx, my, reduce }) => {
  const x = useTransform(mx, (v) => v * f.depth * 12);
  const y = useTransform(my, (v) => v * f.depth * 12);
  return (
    <motion.div className={`absolute ${f.className}`} style={{ x, y }}>
      <motion.div
        animate={reduce ? undefined : { y: [0, -14, 0], rotate: [0, f.rot, 0] }}
        transition={{ duration: f.dur, repeat: Infinity, ease: "easeInOut" }}
      >
        <div
          className={`overflow-hidden ${f.shape} bg-eco-beige/60 ring-1 ring-eco-kraft/40 shadow-[0_35px_60px_-20px_rgba(25,59,40,0.35)]`}
        >
          <img
            src={f.src}
            alt={f.alt}
            draggable={false}
            className="aspect-square h-auto w-full select-none object-cover"
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

const HEADLINE = ["PACKAGING", "A GREENER", "TOMORROW."];

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const mx = useSpring(0, { stiffness: 50, damping: 16 });
  const my = useSpring(0, { stiffness: 50, damping: 16 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const compY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);

  const onMouseMove = (e) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };

  return (
    <section ref={ref} onMouseMove={onMouseMove} data-testid="hero-section" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-[-10%] h-[540px] w-[540px] rounded-full bg-eco-natural/15 blur-[140px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-20%] left-[-10%] h-[460px] w-[460px] rounded-full bg-eco-kraft/15 blur-[130px]"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-5 pb-20 pt-32 sm:px-8 lg:min-h-screen lg:grid-cols-12 lg:gap-6 lg:pb-28 lg:pt-24">
        <div className="lg:col-span-6">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
            className="font-mono text-[11px] font-medium uppercase tracking-[0.32em] text-eco-forest"
            data-testid="hero-eyebrow"
          >
            Sustainable food &amp; shipping packaging
          </motion.p>

          <h1
            className="mt-6 font-display text-4xl font-medium leading-[1.04] tracking-[-0.02em] text-eco-deep sm:text-5xl lg:text-6xl"
            data-testid="hero-headline"
          >
            {HEADLINE.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className={`block ${i === 2 ? "italic text-eco-forest" : ""}`}
                  initial={{ y: "112%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, ease: EASE, delay: 0.18 + i * 0.13 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.62 }}
            className="mt-7 font-display text-xl italic text-eco-forest sm:text-2xl"
            data-testid="hero-supporting-text"
          >
            Smarter packaging. Sustainable choices. A better future.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.72 }}
            className="mt-4 max-w-md text-base leading-relaxed text-eco-ink/75"
            data-testid="hero-description"
          >
            Discover thoughtfully selected packaging solutions designed to bring together
            functionality, convenience and environmental responsibility.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.84 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#products"
              data-testid="hero-explore-products-btn"
              className="group inline-flex items-center gap-3 rounded-full bg-eco-forest px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-eco-cream transition-all duration-300 hover:bg-eco-deep hover:shadow-[0_20px_40px_-12px_rgba(25,59,40,0.5)]"
            >
              Explore Our Products
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              data-testid="hero-enquire-btn"
              className="inline-flex items-center gap-3 rounded-full border border-eco-forest/40 px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-eco-forest transition-all duration-300 hover:border-eco-forest hover:bg-eco-forest hover:text-eco-cream"
            >
              Enquire Now
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.05 }}
            className="mt-12 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-eco-ink/55"
          >
            <span className="h-px w-10 bg-eco-kraft/60" />
            {CONTACT_PERSON} · {PHONE_DISPLAY}
          </motion.div>
        </div>

        <motion.div style={{ y: compY }} className="relative lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.35 }}
            className="relative mx-auto aspect-square w-full max-w-[560px]"
          >
            <div className="absolute inset-x-[7%] inset-y-0 rounded-b-[3rem] rounded-t-full border border-eco-kraft/30 bg-gradient-to-b from-eco-beige/80 via-eco-cream/50 to-eco-offwhite/30" />
            <div className="absolute inset-x-[15%] inset-y-[7%] rounded-b-[2.5rem] rounded-t-full border border-eco-kraft/20" />

            {FLOATS.map((f) => (
              <FloatObject key={f.key} f={f} mx={mx} my={my} reduce={reduce} />
            ))}

            <div className="absolute bottom-[0%] left-[38%] z-40 hidden h-28 w-28 items-center justify-center rounded-full bg-eco-forest shadow-[0_18px_40px_-14px_rgba(25,59,40,0.6)] sm:flex">
              <motion.svg
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                viewBox="0 0 100 100"
                className="h-full w-full"
                aria-hidden
              >
                <defs>
                  <path id="badge-circle" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" />
                </defs>
                <text className="fill-eco-cream" style={{ fontSize: "8.2px", letterSpacing: "2.5px", fontFamily: "JetBrains Mono, monospace" }}>
                  <textPath href="#badge-circle">PACK BETTER • LIVE GREENER • PACK BETTER •</textPath>
                </text>
              </motion.svg>
              <Leaf className="absolute h-6 w-6 text-eco-beige" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
    import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ABOUT_IMAGE } from "../data/products";
import { FadeUp, MaskLine, Eyebrow } from "./Reveal";

export default function About() {
  const imgRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: imgRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [50, -50]);

  return (
    <section id="about" data-testid="about-section" className="scroll-mt-24 py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <FadeUp>
            <Eyebrow>About Us</Eyebrow>
          </FadeUp>
          <h2
            className="mt-5 font-display text-3xl font-medium leading-[1.08] tracking-[-0.02em] text-eco-deep sm:text-4xl lg:text-5xl"
            data-testid="about-heading"
          >
            <MaskLine delay={0.05}>PACKAGING WITH</MaskLine>
            <MaskLine delay={0.15}>
              <span className="italic text-eco-forest">PURPOSE.</span>
            </MaskLine>
          </h2>

          <FadeUp delay={0.15} className="mt-8 space-y-5">
            <p className="max-w-xl text-base leading-relaxed text-eco-ink/80 sm:text-lg">
              At ECOGUARD PACKAGING, we believe packaging can do more than protect products. It can
              represent thoughtful choices and a commitment to a better future.
            </p>
            <p className="max-w-xl text-base leading-relaxed text-eco-ink/75">
              Our collection brings together sustainable food packaging and shipping solutions
              designed to meet modern packaging needs while encouraging more responsible material
              choices.
            </p>
          </FadeUp>

          <FadeUp delay={0.25}>
            <a
              href="#products"
              data-testid="about-collection-link"
              className="group mt-10 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-eco-forest"
            >
              <span className="border-b border-eco-kraft/60 pb-1 transition-colors duration-300 group-hover:border-eco-forest">
                Explore the collection
              </span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </FadeUp>
        </div>

        <FadeUp delay={0.1}>
          <div ref={imgRef} className="relative">
            <div className="overflow-hidden rounded-[2rem] rounded-tr-[9rem] shadow-[0_40px_80px_-30px_rgba(25,59,40,0.35)]">
              <motion.img
                style={{ y }}
                src={ABOUT_IMAGE}
                alt="Sustainable packaging materials arranged on a wooden table"
                className="h-[420px] w-full scale-110 object-cover lg:h-[520px]"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 left-6 rounded-2xl border border-eco-kraft/25 bg-eco-offwhite/95 px-6 py-4 shadow-lg backdrop-blur-md sm:left-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-eco-forest">
                Food packaging · Shipping solutions
              </p>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
  import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import { PRODUCTS } from "../data/products";
import { productEnquiryLink } from "../lib/whatsapp";
import { FadeUp, MaskLine, Eyebrow, EASE } from "./Reveal";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const WhatsAppIcon = ({ className = "h-4 w-4" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.83 9.83 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.13-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.73-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z" />
  </svg>
);

const StockPill = ({ product }) => (
  <span className="inline-flex items-center gap-2 rounded-full border border-eco-natural/30 bg-eco-natural/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-eco-forest">
    <span className="h-1.5 w-1.5 rounded-full bg-eco-natural" />
    {product.stock_qty} {product.stock_unit} in stock
  </span>
);

const TagList = ({ product }) => {
  const tags = product.specs?.length ? product.specs : product.features;
  if (!tags?.length) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((t) => (
        <span
          key={t}
          className="rounded-full bg-eco-beige/50 px-3 py-1 text-[11px] leading-5 text-eco-ink/75"
        >
          {t}
        </span>
      ))}
    </div>
  );
};

const ProductBody = ({ product }) => (
  <div className="flex h-full flex-col p-6 sm:p-7">
    <div className="flex items-start justify-between gap-3">
      <span className="font-mono text-xs tracking-[0.2em] text-eco-kraft">{product.no}</span>
      {product.brand && (
        <span className="rounded-full border border-eco-kraft/30 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.18em] text-eco-kraft">
          {product.brand}
        </span>
      )}
    </div>
    <h3 className="mt-3 font-display text-xl leading-snug text-eco-deep sm:text-2xl" data-testid={`product-name-${product.id}`}>
      {product.name}
    </h3>
    <p className="mt-3 text-sm leading-relaxed text-eco-ink/70">{product.description}</p>
    <div className="mt-4 flex items-center gap-2 text-xs text-eco-ink/60">
      <Layers className="h-3.5 w-3.5 text-eco-natural" />
      <span className="uppercase tracking-[0.12em]">{product.material}</span>
    </div>
    <div className="mt-4">
      <TagList product={product} />
    </div>
    <div className="mt-5">
      <StockPill product={product} />
    </div>
    <a
      href={productEnquiryLink(product.name)}
      target="_blank"
      rel="noreferrer"
      data-testid={`product-whatsapp-btn-${product.id}`}
      className="group/btn mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-eco-forest/35 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-eco-forest transition-all duration-300 hover:border-eco-forest hover:bg-eco-forest hover:text-eco-cream"
    >
      <WhatsAppIcon className="h-4 w-4" />
      Enquire on WhatsApp
      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
    </a>
  </div>
);

const CardShell = ({ product, className = "" }) => (
  <motion.article
    initial={{ opacity: 0, y: 36 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.75, ease: EASE }}
    whileHover={{ y: -6 }}
    className={`group overflow-hidden rounded-3xl border border-eco-kraft/25 bg-eco-offwhite shadow-[0_10px_30px_-18px_rgba(25,59,40,0.25)] transition-shadow duration-500 hover:shadow-[0_30px_60px_-20px_rgba(25,59,40,0.35)] ${className}`}
    data-testid={`product-card-${product.id}`}
  >
    <div className="relative aspect-[4/3] overflow-hidden bg-eco-cream">
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <span className="absolute left-4 top-4 rounded-full bg-eco-cream/90 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-eco-deep">
        {product.no}
      </span>
    </div>
    <ProductBody product={product} />
  </motion.article>
);

export default function ProductCatalogue() {
  const [items, setItems] = useState(PRODUCTS);

  useEffect(() => {
    let mounted = true;
    fetch(`${API}/products`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (mounted && Array.isArray(data) && data.length) {
          setItems(
            data.map((p, i) => ({
              ...p,
              no: String(i + 1).padStart(2, "0"),
            }))
          );
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const [featured, ...rest] = items;

  return (
    <section id="products" data-testid="products-section" className="scroll-mt-24 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <FadeUp>
              <Eyebrow>Our Product Collection</Eyebrow>
            </FadeUp>
            <h2
              className="mt-5 font-display text-3xl font-medium leading-[1.08] tracking-[-0.02em] text-eco-deep sm:text-4xl lg:text-5xl"
              data-testid="products-heading"
            >
              <MaskLine delay={0.05}>SEVEN PRODUCTS,</MaskLine>
              <MaskLine delay={0.15}>
                <span className="italic text-eco-forest">ONE RESPONSIBLE CHOICE.</span>
              </MaskLine>
            </h2>
          </div>
          <FadeUp delay={0.2} className="max-w-sm">
            <p className="text-sm leading-relaxed text-eco-ink/70">
              A curated catalogue of sustainable food packaging and shipping solutions. Enquire
              directly on WhatsApp for pricing and availability.
            </p>
          </FadeUp>
        </div>

        {featured && (
          <motion.article
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease: EASE }}
            className="group mt-16 grid overflow-hidden rounded-3xl border border-eco-kraft/25 bg-eco-offwhite shadow-[0_20px_50px_-25px_rgba(25,59,40,0.35)] lg:grid-cols-2"
            data-testid={`product-card-${featured.id}`}
          >
            <div className="relative min-h-[320px] overflow-hidden bg-eco-cream lg:min-h-[480px]">
              <img
                src={featured.image}
                alt={featured.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="absolute left-5 top-5 rounded-full bg-eco-cream/90 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.2em] text-eco-deep">
                {featured.no}
              </span>
            </div>
            <ProductBody product={featured} />
          </motion.article>
        )}

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p, i) => (
            <FadeUp key={p.id} delay={(i % 3) * 0.1} className={i % 3 === 1 ? "lg:translate-y-10" : ""}>
              <CardShell product={p} className="h-full" />
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
import { Sprout, PackageCheck, Boxes, Recycle } from "lucide-react";
import { WHY_US } from "../data/products";
import { FadeUp, MaskLine, Eyebrow } from "./Reveal";

const ICONS = { sprout: Sprout, package: PackageCheck, boxes: Boxes, recycle: Recycle };

export default function WhyUs() {
  return (
    <section
      id="why-us"
      data-testid="why-us-section"
      className="relative scroll-mt-24 overflow-hidden bg-eco-deep py-24 text-eco-cream lg:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-[-10%] h-[480px] w-[480px] rounded-full bg-eco-natural/15 blur-[140px]"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <FadeUp>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.32em] text-eco-natural">
                Why Choose Us?
              </p>
            </FadeUp>
            <h2
              className="mt-5 font-display text-3xl font-medium leading-[1.08] tracking-[-0.02em] sm:text-4xl lg:text-5xl"
              data-testid="why-us-heading"
            >
              <MaskLine delay={0.05}>THOUGHTFUL BY DESIGN,</MaskLine>
              <MaskLine delay={0.15}>
                <span className="italic text-eco-beige">RESPONSIBLE BY CHOICE.</span>
              </MaskLine>
            </h2>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {WHY_US.map((item, i) => {
            const Icon = ICONS[item.icon];
            return (
              <FadeUp key={item.no} delay={i * 0.08}>
                <div
                  className="group h-full rounded-3xl border border-eco-cream/15 p-8 transition-colors duration-500 hover:border-eco-natural/40 hover:bg-eco-cream/5 sm:p-10"
                  data-testid={`why-us-card-${item.no}`}
                >
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-sm tracking-[0.2em] text-eco-natural">{item.no}</span>
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-eco-cream/20 text-eco-beige transition-colors duration-500 group-hover:border-eco-natural/50 group-hover:text-eco-natural">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <h3 className="mt-8 font-display text-2xl leading-snug sm:text-3xl">{item.title}</h3>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-eco-cream/70 sm:text-base">
                    {item.description}
                  </p>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
import { motion } from "framer-motion";
import { MATERIALS } from "../data/products";
import { FadeUp, MaskLine, Eyebrow, EASE } from "./Reveal";

export default function Materials() {
  return (
    <section id="materials" data-testid="materials-section" className="scroll-mt-24 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <FadeUp>
            <Eyebrow>Materials Showcase</Eyebrow>
          </FadeUp>
          <h2
            className="mt-5 font-display text-3xl font-medium leading-[1.08] tracking-[-0.02em] text-eco-deep sm:text-4xl lg:text-5xl"
            data-testid="materials-heading"
          >
            <MaskLine delay={0.05}>NATURAL TEXTURES,</MaskLine>
            <MaskLine delay={0.15}>
              <span className="italic text-eco-forest">HONEST MATERIALS.</span>
            </MaskLine>
          </h2>
          <FadeUp delay={0.2}>
            <p className="mt-6 text-sm leading-relaxed text-eco-ink/70 sm:text-base">
              A close look at the plant-based and fibre-based materials behind our collection.
            </p>
          </FadeUp>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {MATERIALS.map((m, i) => (
            <FadeUp key={m.name} delay={(i % 3) * 0.1} className={i % 3 === 1 ? "lg:translate-y-10" : ""}>
              <motion.figure
                whileHover={{ y: -6 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="group overflow-hidden rounded-3xl border border-eco-kraft/25 bg-eco-offwhite shadow-[0_10px_30px_-18px_rgba(25,59,40,0.25)] transition-shadow duration-500 hover:shadow-[0_30px_60px_-20px_rgba(25,59,40,0.35)]"
                data-testid={`material-card-${i}`}
              >
                <div className="relative h-52 overflow-hidden">
                  <motion.img
                    src={m.image}
                    alt={`${m.name} texture`}
                    loading="lazy"
                    initial={{ scale: 1.18 }}
                    whileInView={{ scale: 1.05 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 1.6, ease: EASE }}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </div>
                <figcaption className="p-6">
                  <h3 className="font-display text-xl text-eco-deep">{m.name}</h3>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-eco-forest">
                    {m.note}
                  </p>
                </figcaption>
              </motion.figure>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
import { useState } from "react";
import { toast, Toaster } from "sonner";
import { ArrowUpRight, Phone, User } from "lucide-react";
import { PRODUCTS } from "../data/products";
import { waLink, CONTACT_PERSON, PHONE_DISPLAY, PHONE_TEL } from "../lib/whatsapp";
import { FadeUp, MaskLine, Eyebrow } from "./Reveal";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const EMPTY = {
  full_name: "",
  business_name: "",
  phone: "",
  product_of_interest: "General enquiry",
  required_quantity: "",
  message: "",
};

const inputCls =
  "w-full rounded-xl border border-eco-kraft/30 bg-eco-cream/50 px-4 py-3.5 text-sm text-eco-ink placeholder:text-eco-ink/35 outline-none transition-all duration-300 focus:border-eco-forest focus:bg-eco-offwhite focus:ring-2 focus:ring-eco-forest/15";

const labelCls = "mb-2 block font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-eco-forest";

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [submitting, setSubmitting] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const whatsappMessage = () =>
    `Hello ECOGUARD PACKAGING, I am ${form.full_name}${
      form.business_name ? ` from ${form.business_name}` : ""
    }. I am interested in ${form.product_of_interest}.${
      form.required_quantity ? ` Required quantity: ${form.required_quantity}.` : ""
    }${form.message ? ` ${form.message}` : ""} You can reach me at ${form.phone}.`;

  const onSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch(`${API}/enquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      toast.success("Enquiry received — continuing on WhatsApp.");
      window.open(waLink(whatsappMessage()), "_blank");
      setForm(EMPTY);
    } catch (err) {
      toast.error("Could not submit the enquiry. Please reach us on WhatsApp instead.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" data-testid="contact-section" className="scroll-mt-24 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <FadeUp>
              <Eyebrow>Contact</Eyebrow>
            </FadeUp>
            <h2
              className="mt-5 font-display text-3xl font-medium leading-[1.08] tracking-[-0.02em] text-eco-deep sm:text-4xl lg:text-5xl"
              data-testid="contact-heading"
            >
              <MaskLine delay={0.05}>LET'S MAKE PACKAGING</MaskLine>
              <MaskLine delay={0.15}>
                <span className="italic text-eco-forest">MORE RESPONSIBLE.</span>
              </MaskLine>
            </h2>
            <FadeUp delay={0.2}>
              <p className="mt-7 max-w-lg text-base leading-relaxed text-eco-ink/75 sm:text-lg">
                Have a packaging requirement? Connect with ECOGUARD PACKAGING and discover
                solutions for your business.
              </p>
            </FadeUp>

            <FadeUp delay={0.3} className="mt-10">
              <div className="space-y-4 rounded-3xl border border-eco-kraft/25 bg-eco-offwhite p-7">
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-eco-forest/10 text-eco-forest">
                    <User className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-eco-ink/50">
                      Contact person
                    </p>
                    <p className="mt-0.5 font-display text-lg text-eco-deep" data-testid="contact-person">
                      {CONTACT_PERSON}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-eco-forest/10 text-eco-forest">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-eco-ink/50">
                      Phone &amp; WhatsApp
                    </p>
                    <a
                      href={`tel:${PHONE_TEL}`}
                      data-testid="contact-phone-link"
                      className="mt-0.5 block font-display text-lg text-eco-deep transition-colors hover:text-eco-forest"
                    >
                      {PHONE_DISPLAY}
                    </a>
                  </div>
                </div>
                <a
                  href={waLink("Hello ECOGUARD PACKAGING, I would like to discuss a packaging requirement.")}
                  target="_blank"
                  rel="noreferrer"
                  data-testid="enquiry-whatsapp-direct-btn"
                  className="mt-2 inline-flex w-full items-center justify-center gap-3 rounded-full bg-wa-green px-8 py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:brightness-110 hover:shadow-[0_20px_40px_-14px_rgba(37,211,102,0.6)]"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden>
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.83 9.83 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.13-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.73-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z" />
                  </svg>
                  Chat on WhatsApp
                </a>
              </div>
            </FadeUp>
          </div>

          <FadeUp delay={0.15}>
            <form
              onSubmit={onSubmit}
              data-testid="enquiry-form"
              className="rounded-3xl border border-eco-kraft/25 bg-eco-offwhite p-7 shadow-[0_30px_70px_-30px_rgba(25,59,40,0.35)] sm:p-10"
            >
              <p className="font-display text-2xl text-eco-deep">Send an enquiry</p>
              <p className="mt-2 text-sm text-eco-ink/60">
                Share your requirement and we will get back with details.
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="full_name" className={labelCls}>Full Name *</label>
                  <input
                    id="full_name"
                    required
                    value={form.full_name}
                    onChange={set("full_name")}
                    placeholder="Your name"
                    className={inputCls}
                    data-testid="enquiry-input-full-name"
                  />
                </div>
                <div>
                  <label htmlFor="business_name" className={labelCls}>Business Name</label>
                  <input
                    id="business_name"
                    value={form.business_name}
                    onChange={set("business_name")}
                    placeholder="Your business"
                    className={inputCls}
                    data-testid="enquiry-input-business-name"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className={labelCls}>Phone Number *</label>
                  <input
                    id="phone"
                    required
                    type="tel"
                    value={form.phone}
                    onChange={set("phone")}
                    placeholder="+91 ..."
                    className={inputCls}
                    data-testid="enquiry-input-phone"
                  />
                </div>
                <div>
                  <label htmlFor="product_of_interest" className={labelCls}>Product of Interest</label>
                  <select
                    id="product_of_interest"
                    value={form.product_of_interest}
                    onChange={set("product_of_interest")}
                    className={inputCls}
                    data-testid="enquiry-select-product"
                  >
                    <option>General enquiry</option>
                    {PRODUCTS.map((p) => (
                      <option key={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="required_quantity" className={labelCls}>Required Quantity</label>
                  <input
                    id="required_quantity"
                    value={form.required_quantity}
                    onChange={set("required_quantity")}
                    placeholder="e.g. 50 pieces"
                    className={inputCls}
                    data-testid="enquiry-input-quantity"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className={labelCls}>Message</label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={set("message")}
                    placeholder="Tell us about your requirement..."
                    className={`${inputCls} resize-none`}
                    data-testid="enquiry-input-message"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                data-testid="enquiry-submit-btn"
                className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-eco-forest px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-eco-cream transition-all duration-300 hover:bg-eco-deep disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? "Submitting..." : "Submit Enquiry"}
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </form>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
import { PRODUCTS } from "../data/products";
import { LOGO_URL } from "../data/products";
import { waLink, CONTACT_PERSON, PHONE_DISPLAY, PHONE_TEL } from "../lib/whatsapp";

const NAV = [
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Why Us", href: "#why-us" },
  { label: "Materials", href: "#materials" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer data-testid="site-footer" className="bg-eco-ink text-eco-cream/75">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <img
              src={LOGO_URL}
              alt="ECOGUARD PACKAGING logo"
              className="h-20 w-auto rounded-2xl bg-eco-cream p-1.5"
              loading="lazy"
            />
            <p className="mt-6 max-w-sm text-sm leading-relaxed">
              ECOGUARD PACKAGING offers sustainable food packaging and shipping solutions designed
              to bring together functionality, convenience and environmental responsibility.
            </p>
            <p className="mt-6 font-display text-lg italic text-eco-beige">Pack Better. Live Greener.</p>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-eco-natural">
              Quick Links
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition-colors duration-300 hover:text-eco-cream" data-testid={`footer-nav-${l.label.toLowerCase().replace(" ", "-")}`}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-eco-natural">
              Product Collection
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              {PRODUCTS.map((p) => (
                <li key={p.id}>
                  <a href="#products" className="transition-colors duration-300 hover:text-eco-cream" data-testid={`footer-product-${p.id}`}>
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-eco-natural">
              Contact
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              <li>{CONTACT_PERSON}</li>
              <li>
                <a href={`tel:${PHONE_TEL}`} className="transition-colors duration-300 hover:text-eco-cream" data-testid="footer-phone-link">
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={waLink("Hello ECOGUARD PACKAGING, I would like to enquire about your sustainable packaging solutions.")}
                  target="_blank"
                  rel="noreferrer"
                  data-testid="footer-whatsapp-link"
                  className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-eco-cream"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-wa-green" aria-hidden>
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.83 9.83 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.13-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.73-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z" />
                  </svg>
                  WhatsApp — {PHONE_DISPLAY}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-eco-cream/10 pt-8 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} ECOGUARD PACKAGING. All rights reserved.</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-eco-cream/50">
            Pack Better. Live Greener.
          </p>
        </div>
      </div>
    </footer>
  );
}
import { motion } from "framer-motion";
import { generalEnquiryLink } from "../lib/whatsapp";

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={generalEnquiryLink()}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.4, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      data-testid="floating-whatsapp-trigger"
      aria-label="Chat with ECOGUARD PACKAGING on WhatsApp"
      className="group fixed bottom-6 right-6 z-[90] flex h-14 w-14 items-center justify-center rounded-full bg-wa-green text-white shadow-[0_18px_40px_-10px_rgba(37,211,102,0.65)]"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-wa-green opacity-25" aria-hidden />
      <svg viewBox="0 0 24 24" fill="currentColor" className="relative h-7 w-7" aria-hidden>
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.83 9.83 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.13-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.73-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z" />
      </svg>
      <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-full bg-eco-ink px-4 py-2 text-[11px] font-medium text-eco-cream opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100">
        Quick enquiry on WhatsApp
      </span>
    </motion.a>
  );
}
import Marquee from "react-fast-marquee";
import { Leaf } from "lucide-react";

const ITEMS = [
  "Pack Better. Live Greener.",
  "Bamboo Fibre",
  "Wheat Straw",
  "Cornstarch",
  "Sugarcane Bagasse",
  "Kraft Paper",
  "Starch-Based Polymers",
];

export default function EditorialMarquee() {
  return (
    <div className="border-y border-eco-ink/30 bg-eco-deep py-5" data-testid="editorial-marquee">
      <Marquee speed={35} gradient={false}>
        {ITEMS.map((t, i) => (
          <span key={i} className="mx-8 inline-flex items-center gap-8">
            <span
              className={
                i === 0
                  ? "whitespace-nowrap font-display text-lg italic text-eco-beige"
                  : "whitespace-nowrap font-mono text-xs font-medium uppercase tracking-[0.3em] text-eco-cream/75"
              }
            >
              {t}
            </span>
            <Leaf className="h-3.5 w-3.5 shrink-0 text-eco-natural" aria-hidden />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
import { motion } from "framer-motion";

export const EASE = [0.16, 1, 0.3, 1];

export const FadeUp = ({ children, delay = 0, y = 28, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.8, ease: EASE, delay }}
    className={className}
  >
    {children}
  </motion.div>
);

export const MaskLine = ({ children, delay = 0, className = "" }) => (
  <motion.span
    className={`block overflow-hidden ${className}`}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3 }}
    aria-hidden={false}
  >
    <motion.span
      className="block will-change-transform"
      variants={{ hidden: { y: "112%" }, visible: { y: 0 } }}
      transition={{ duration: 0.95, ease: EASE, delay }}
    >
      {children}
    </motion.span>
  </motion.span>
);

export const Eyebrow = ({ children }) => (
  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.32em] text-eco-forest">
    {children}
  </p>
);
