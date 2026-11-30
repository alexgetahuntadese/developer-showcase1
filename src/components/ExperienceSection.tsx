import { motion } from "framer-motion";
import { BriefcaseBusiness, MapPin } from "lucide-react";

const experience = [
  {
    role: "Information Communication Technology Officer",
    company: "AL-IMPEX BUSINESS PLC",
    location: "Addis Ababa, Ethiopia",
    current: true,
    summary:
      "Leading ICT operations and Odoo 17/18 Enterprise administration, including multi-company workflows, payroll and time-off automation, ZKTeco biometric attendance integrations, and resilient network infrastructure.",
    tags: ["Odoo Enterprise", "ERP", "Infrastructure", "Automation"],
  },
  {
    role: "Senior ICT Officer & IT Team Leader",
    company: "Afran General Hospital",
    location: "Ethiopia",
    current: false,
    summary:
      "Led the hospital’s IT team and supported technology operations across a healthcare environment.",
    tags: ["IT Leadership", "Healthcare IT", "Systems Administration"],
  },
  {
    role: "System and Network Administrator",
    company: "Civil Registration Agency",
    location: "Ethiopia",
    current: false,
    summary:
      "Managed systems and network administration for the Civil Registration Agency over a six-year tenure.",
    tags: ["Network Administration", "Systems", "Public Sector"],
  },
];

const ExperienceSection = () => (
  <section id="experience" className="py-32 px-6">
    <div className="max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
      >
        <p className="font-mono text-sm tracking-widest text-primary mb-4 uppercase">Career</p>
        <h2 className="font-display text-3xl sm:text-5xl font-bold mb-5 tracking-tight">
          Professional experience.
        </h2>
        <p className="text-muted-foreground max-w-2xl mb-12">
          Building and supporting dependable technology across enterprise, healthcare, and public-sector teams.
        </p>
      </motion.div>

      <div className="relative space-y-5 before:absolute before:left-[19px] before:top-8 before:bottom-8 before:w-px before:bg-border">
        {experience.map((job, index) => (
          <motion.article
            key={job.company}
            className="relative pl-12"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: index * 0.1 }}
          >
            <span className="absolute left-2.5 top-7 z-10 flex h-[18px] w-[18px] items-center justify-center rounded-full border border-primary bg-background">
              <span className="h-2 w-2 rounded-full bg-primary" />
            </span>
            <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="mb-3 flex items-center gap-2 text-primary">
                    <BriefcaseBusiness size={16} />
                    {job.current && <span className="font-mono text-xs uppercase tracking-wider">Current role</span>}
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold">{job.role}</h3>
                  <p className="mt-1 text-primary font-medium">{job.company}</p>
                </div>
                <p className="flex shrink-0 items-center gap-2 text-sm text-muted-foreground">
                  <MapPin size={15} /> {job.location}
                </p>
              </div>
              <p className="mt-5 leading-relaxed text-muted-foreground">{job.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default ExperienceSection;
