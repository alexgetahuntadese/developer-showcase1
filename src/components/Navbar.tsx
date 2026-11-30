import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 border-b border-border/70 bg-background/75 px-6 py-4 backdrop-blur-xl"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.6 }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <a href="#" className="font-display font-bold text-lg text-foreground">
          Alexander<span className="text-primary">.</span>
        </a>
        <div className="flex gap-4 sm:gap-8">
          {["Projects", "Experience", "About", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="font-mono text-xs text-muted-foreground transition-colors hover:text-primary sm:text-sm"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
