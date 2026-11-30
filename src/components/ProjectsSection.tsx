import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import geshImage from "@/assets/project-gesh.jpg";
import quizImage from "@/assets/project-mindsprintedu.jpg";
import faydaImage from "@/assets/project-faydalink.svg";
import cpdImage from "@/assets/project-afran-cpd.svg";
import queueImage from "@/assets/project-clinic-queue.svg";
import feedbackImage from "@/assets/project-hospital-feedback.svg";

type Project = {
  name: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
  badge?: string;
  liveUrl?: string;
  githubUrl?: string;
};

const projects: Project[] = [
  {
    name: "Gesh Giving Platform",
    category: "Nonprofit · Fintech",
    description: "A digital giving experience built to help Ethiopian churches and communities support their missions.",
    image: geshImage,
    tags: ["Payments", "Community", "Web app"],
    liveUrl: "https://gesh-giving-platform.vercel.app/",
  },
  {
    name: "FaydaLink",
    category: "Identity · GovTech",
    description: "An institution onboarding concept that demonstrates a clear, accessible journey for digital identity services.",
    image: faydaImage,
    tags: ["React", "Onboarding", "Identity"],
    badge: "Concept demo · Sample data",
    liveUrl: "https://ethiopiaye.vercel.app/",
    githubUrl: "https://github.com/alexgetahuntadese/ethiopiaye",
  },
  {
    name: "Afran Hospital CPD Center",
    category: "Healthcare · Learning",
    description: "A focused digital home for continuous professional development at Afran Hospital.",
    image: cpdImage,
    tags: ["Healthcare", "Professional learning", "Web"],
    liveUrl: "https://afranhospital-cpd-center.vercel.app/",
    githubUrl: "https://github.com/alexgetahuntadese/afran-sparkle-landing",
  },
  {
    name: "Clinic Queue & Kiosk",
    category: "Healthcare · Operations",
    description: "A LAN-based clinic workflow for patient registration, reception and doctor queue handling, and waiting-room display.",
    image: queueImage,
    tags: ["WPF", ".NET", "Queue management"],
    githubUrl: "https://github.com/alexgetahuntadese/Afran-Hospital-Kiosk-Order-Mangement-System",
  },
  {
    name: "Hospital Feedback Portal",
    category: "Healthcare · Service quality",
    description: "A digital feedback and compliance project designed around clearer patient communication and service follow-up.",
    image: feedbackImage,
    tags: ["Patient feedback", "Compliance", "Web app"],
    githubUrl: "https://github.com/alexgetahuntadese/Afran-General-Hospital-Compliant-and-Feedback-System",
  },
  {
    name: "EthioQuiz 2050",
    category: "Education · EdTech",
    description: "An online learning experience that makes quiz-based practice engaging and easy to access.",
    image: quizImage,
    tags: ["Education", "Quizzes", "Web app"],
    liveUrl: "https://mindsprintedu.vercel.app/",
    githubUrl: "https://github.com/alexgetahuntadese/harme-quizzes-97",
  },
];

const ProjectsSection = () => (
  <section id="projects" className="px-6 py-28 sm:py-32">
    <div className="mx-auto max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="mb-12 max-w-2xl"
      >
        <p className="mb-4 font-mono text-sm uppercase tracking-widest text-primary">Selected work</p>
        <h2 className="mb-5 font-display text-3xl font-bold tracking-tight sm:text-5xl">
          Digital products built for teams.
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          From hospital operations and professional learning to community giving and education, these projects turn practical needs into approachable digital experiences.
        </p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => (
          <motion.article
            key={project.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
            className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
              <img src={project.image} alt={`${project.name} preview`} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" loading="lazy" />
              {project.badge && <span className="absolute left-4 top-4 rounded-full border border-border/70 bg-background/90 px-3 py-1.5 text-xs font-medium text-foreground shadow-sm">{project.badge}</span>}
            </div>
            <div className="p-6">
              <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-primary">{project.category}</p>
              <h3 className="mb-2 font-display text-xl font-semibold tracking-tight">{project.name}</h3>
              <p className="min-h-[4.5rem] text-sm leading-relaxed text-muted-foreground">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => <span key={tag} className="rounded-full bg-secondary px-2.5 py-1 text-xs text-secondary-foreground">{tag}</span>)}
              </div>
              <div className="mt-6 flex items-center gap-4 border-t border-border pt-4 text-sm font-medium">
                {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-primary transition hover:opacity-75">View project <ArrowUpRight size={16} /></a>}
                {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-muted-foreground transition hover:text-foreground"><Github size={15} /> Source</a>}
                {!project.liveUrl && !project.githubUrl && <span className="text-muted-foreground">Project preview</span>}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
