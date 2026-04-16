import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { GraduationCap, Award } from "lucide-react";

export function EducationSection() {
  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading title="Education" subtitle="Academic background and qualifications" />

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-card border border-border rounded-2xl p-8"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="p-3 rounded-xl bg-gold-muted text-primary">
                <GraduationCap size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">Bachelor of Computer Science</h3>
                <p className="text-primary font-medium">Mansoura University</p>
                <p className="text-sm text-muted-foreground">2018 – 2021 · Mansoura, Egypt</p>
              </div>
            </div>
            <div className="ml-14 space-y-2 text-sm text-muted-foreground">
              <p><strong className="text-foreground">GPA:</strong> 3.1 / 4.0</p>
              <p><strong className="text-foreground">Graduation Project:</strong> EDCRC Project — Grade: Excellent</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-card border border-border rounded-2xl p-8"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="p-3 rounded-xl bg-gold-muted text-primary">
                <Award size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">Languages</h3>
                <p className="text-sm text-muted-foreground mt-1">Communication proficiency</p>
              </div>
            </div>
            <div className="ml-14 space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-foreground font-medium">Arabic</span>
                  <span className="text-muted-foreground">Native</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-gold rounded-full" style={{ width: "100%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-foreground font-medium">English</span>
                  <span className="text-muted-foreground">Professional</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-gold rounded-full" style={{ width: "80%" }} />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
