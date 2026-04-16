import { motion } from "framer-motion";
import { Download, FileText } from "lucide-react";

export function CVDownloadSection() {
  return (
    <section className="py-20 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto bg-card border border-border rounded-2xl p-10 text-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--gold-muted)_0%,_transparent_70%)]" />
        <div className="relative z-10">
          <div className="inline-flex p-4 rounded-2xl bg-gold-muted text-primary mb-6">
            <FileText size={32} />
          </div>
          <h3 className="text-2xl font-bold mb-3">Get My Full CV</h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Download my complete resume with detailed experience, skills, and qualifications.
          </p>
          <a
            href="/Mohamed_CV.pdf"
            download
            className="inline-flex items-center gap-2 bg-gradient-gold text-primary-foreground font-semibold px-8 py-3.5 rounded-xl hover:opacity-90 transition-opacity"
          >
            <Download size={18} />
            Download CV (PDF)
          </a>
        </div>
      </motion.div>
    </section>
  );
}
