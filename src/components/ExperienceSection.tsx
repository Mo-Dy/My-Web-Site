import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    title: "Data Analyst Supervisor",
    company: "Almajed For Oud",
    location: "Riyadh, Saudi Arabia",
    period: "2023 – Present",
    highlights: [
      "Lead analytics teams and manage enterprise-level Power BI dashboards across finance, sales, CRM, marketing, e-commerce, and HR",
      "Architected dynamic data pipelines integrating Azure Data Lake, SQL Server, MySQL, APIs, and social platforms into Power BI",
      "Conducted Big Data analysis on 500+ GB datasets to drive strategic business decisions",
      "Built an AI conversational agent for automated information delivery and user query resolution",
      "Designed and managed full financial budgets with forecasting, cost estimation, and variance analysis",
      "Implemented Row-Level Security (RLS) and Power BI security roles for strict data governance",
      "Automated daily reporting workflows using Python and VBA, distributed via email and WhatsApp",
      "Led technical interviews to hire data analysts, assessing SQL, Python, and analytical capabilities",
    ],
  },
  {
    title: "Data Analyst",
    company: "Alasdekaa Groups",
    location: "Alexandria, Egypt",
    period: "2021 – 2023",
    highlights: [
      "Consolidated data from diverse sources and organized it within the Data Warehouse",
      "Planned budgets and developed KPI reports to track and monitor organizational progress",
      "Produced daily, weekly, monthly, quarterly, and annual reports for leadership",
      "Performed in-depth customer analysis and promotions analysis to improve targeting",
      "Collaborated across channels including retail, key accounts, horeca, and manufacturing",
      "Delivered interactive business review presentations to stakeholders",
    ],
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 px-6 bg-gradient-surface">
      <div className="max-w-5xl mx-auto">
        <SectionHeading title="Experience" subtitle="My professional journey" />

        <div className="space-y-8">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className="bg-card border border-border rounded-2xl p-8 hover:border-primary/30 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-gold-muted text-primary mt-1">
                    <Briefcase size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{exp.title}</h3>
                    <p className="text-primary font-medium">{exp.company}</p>
                    <p className="text-sm text-muted-foreground">{exp.location}</p>
                  </div>
                </div>
                <span className="text-sm text-muted-foreground mt-2 md:mt-1 font-mono">{exp.period}</span>
              </div>
              <ul className="space-y-2 ml-14">
                {exp.highlights.map((h, j) => (
                  <li key={j} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-primary mt-1.5 shrink-0">▸</span>
                    {h}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
