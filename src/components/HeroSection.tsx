import { motion } from "framer-motion";
import { Download, FolderOpen, Mail, MessageCircle } from "lucide-react";

export function HeroSection({ onOpenChat }: { onOpenChat: () => void }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--gold-muted)_0%,_transparent_50%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />

      <div className="relative z-10 max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex flex-col items-center mb-8">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-primary shadow-xl mb-6">
              <img
                src="/images/profile-photo.jpg"
                alt="Mohamed Abd El-Wahab"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-primary font-medium tracking-widest uppercase text-sm mb-4">
              Data Analyst Supervisor
            </p>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
              Mohamed{" "}
              <span className="text-gradient-gold">Abd El-Wahab</span>
            </h1>
          </div>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Transforming complex datasets into strategic insights. I lead analytics teams, build enterprise dashboards, and deliver data-driven solutions that power business growth across finance, sales, and operations.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <a
            href="/Mohamed_CV.pdf"
            download
            className="inline-flex items-center gap-2 bg-gradient-gold text-primary-foreground font-semibold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity"
          >
            <Download size={18} />
            Download CV
          </a>
          <a
            href="#projects"
            className="inline-flex items-center gap-2 border border-border bg-card text-foreground font-semibold px-6 py-3 rounded-xl hover:bg-secondary transition-colors"
          >
            <FolderOpen size={18} />
            View Projects
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border border-border bg-card text-foreground font-semibold px-6 py-3 rounded-xl hover:bg-secondary transition-colors"
          >
            <Mail size={18} />
            Contact Me
          </a>
          <button
            onClick={onOpenChat}
            className="inline-flex items-center gap-2 border border-primary bg-gold-muted text-primary font-semibold px-6 py-3 rounded-xl hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            <MessageCircle size={18} />
            Chat with Me
          </button>
        </motion.div>
      </div>
    </section>
  );
}
