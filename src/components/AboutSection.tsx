import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

export function AboutSection() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading title="About Me" subtitle="Who I am and what I bring to the table" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="grid md:grid-cols-2 gap-10"
        >
          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              I'm a <strong className="text-foreground">Data Analyst Supervisor</strong> based in Riyadh, Saudi Arabia, with a passion for turning raw data into business intelligence that drives real results. With a background in Computer Science and hands-on experience across industries, I specialize in building enterprise-level analytics ecosystems.
            </p>
            <p>
              My work spans designing KPI frameworks, managing end-to-end budgeting processes, and creating automated reporting systems that serve executives and operational teams alike. I've handled datasets exceeding 500 GB and integrated data from Azure Data Lake, SQL Server, APIs, and social platforms.
            </p>
          </div>
          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              Beyond technical execution, I lead and mentor analytics teams, conduct technical interviews, deliver training programs, and collaborate with cross-functional departments to ensure data initiatives align with business objectives.
            </p>
            <p>
              I'm known for building <strong className="text-foreground">AI conversational agents</strong>, intelligent automation tools using Python and VBA, and maintaining strict data governance through Row-Level Security. I'm committed to continuous learning and staying at the forefront of data analytics and AI innovation.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
