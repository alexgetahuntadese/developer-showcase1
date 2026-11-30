import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, HeartPulse, Landmark, GraduationCap, UsersRound } from "lucide-react";

const focusAreas = [
  { icon: HeartPulse, label: "Healthcare & operations" },
  { icon: Landmark, label: "Identity & public services" },
  { icon: GraduationCap, label: "Learning & education" },
  { icon: UsersRound, label: "Community platforms" },
];

const HeroSection = () => (
  <section className="relative flex min-h-[92svh] items-center overflow-hidden px-6 pb-24 pt-32 sm:pt-36">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-[0.035]"
      style={{
        backgroundImage: "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
        backgroundSize: "56px 56px",
        maskImage: "linear-gradient(to bottom, black, transparent 85%)",
      }}
    />
    <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-1/4 h-[34rem] w-[34rem] rounded-full bg-primary/10 blur-[120px]" />

    <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[minmax(0,1.5fr)_minmax(18rem,0.75fr)] lg:gap-16">
      <div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-primary/20 bg-primary/[0.07] px-3.5 py-2 text-xs font-medium tracking-wide text-primary sm:text-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Software developer · Digital product builder
          </div>
          <p className="mb-4 font-display text-lg font-medium text-muted-foreground sm:text-xl">
            Alexander Getahun Tadese
          </p>
        </motion.div>

        <motion.h1
          className="mb-7 max-w-4xl font-display text-[2.8rem] font-bold leading-[1.02] tracking-[-0.055em] sm:text-6xl lg:text-[5.2rem]"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          I build digital systems
          <br className="hidden sm:block" /> {" "}
          for people doing
          <br className="hidden sm:block" /> {" "}
          <span className="text-gradient">important work.</span>
        </motion.h1>

        <motion.p
          className="mb-10 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          I turn real-world challenges into thoughtful, dependable software—from hospital workflows and digital identity to learning and community platforms.
        </motion.p>

        <motion.div
          className="flex flex-wrap items-center gap-3"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
        >
          <a href="#projects" className="group inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition hover:-translate-y-0.5 hover:brightness-110">
            Explore my work <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </a>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-lg border border-border bg-background/40 px-5 py-3 text-sm font-medium text-foreground transition hover:border-primary/40 hover:bg-primary/[0.06]">
            Let’s connect
          </a>
        </motion.div>
      </div>

      <motion.aside
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative hidden lg:block"
        aria-label="Areas of project experience"
      >
        <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-primary/15 via-transparent to-indigo-500/10 blur-2xl" />
        <div className="relative rounded-2xl border border-white/[0.09] bg-card/75 p-7 shadow-2xl shadow-black/20 backdrop-blur-xl">
          <div className="mb-7 flex items-center justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">Areas of focus</p>
              <p className="mt-2 font-display text-lg font-semibold">Technology with purpose</p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
              <ArrowDown size={18} />
            </div>
          </div>
          <div className="space-y-2">
            {focusAreas.map(({ icon: Icon, label }, index) => (
              <div key={label} className="flex items-center gap-3 rounded-xl border border-transparent bg-background/35 px-3.5 py-3 transition hover:border-primary/20 hover:bg-primary/[0.06]">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon size={17} /></span>
                <span className="text-sm font-medium text-foreground/90">{label}</span>
                <span className="ml-auto font-mono text-[10px] text-muted-foreground/60">0{index + 1}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 border-t border-border/70 pt-5 text-xs leading-relaxed text-muted-foreground">
            Practical digital experiences, shaped around the people and teams who use them.
          </p>
        </div>
      </motion.aside>
    </div>

    <motion.div
      className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground/70"
      animate={{ y: [0, 6, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden="true"
    >
      <ArrowDown className="h-4 w-4" />
    </motion.div>
  </section>
);

export default HeroSection;
