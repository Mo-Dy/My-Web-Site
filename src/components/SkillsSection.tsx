import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

const skillGroups = [
  {
    category: "BI & Visualization",
    skills: ["Power BI", "Tableau", "Python Visualization", "Excel Dashboard", "HTML & Css Visualization"],
  },
  {
    category: "Programming",
    skills: ["Python", "SQL", "VBA", "HTML", "CSS" , "Daxs"],
  },
  {
    category: "Analytics",
    skills: ["Advanced Data Analytics", "Statistical Modeling", "Forecasting & Predictive Analytics", "Probability & Risk Analysis", "Real-Time Data Processing"],
  },
  {
    category: "Data Engineering",
    skills: ["Azure Data Lake", "SQL Server", "MySQL", "Data Warehousing", "ETL Pipelines", "APIs Integration" , "MS Fabric"],
  },
  {
    category: "Business & Leadership",
    skills: ["Team Leadership", "KPI Design", "Budget Planning", "Technical Interviews", "Training & Mentorship", "Cross-functional Collaboration" , "Customers Segmentation"],
  },
  {
    category: "Tools & Platforms",
    skills: ["Power BI Service", "SharePoint", "AI Agents", "Row-Level Security", "Automated Reporting", "Big Data (500+ GB)" , "Tableua" , "MS Office" , "AI Platforms"],
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading title="Skills & Expertise" subtitle="Technologies and capabilities I bring to every project" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-card border border-border rounded-2xl p-6 hover:border-primary/30 transition-colors"
            >
              <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-medium px-3 py-1.5 rounded-full bg-gold-muted text-primary border border-primary/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
