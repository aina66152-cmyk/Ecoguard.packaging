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
