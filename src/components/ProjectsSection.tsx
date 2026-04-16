import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { ExternalLink } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";

const projects = [
  {
    title: "Audit Report Dashboard",
    description: "Comprehensive P&L analysis with revenue performance tracking, cost breakdown, margin analysis, and budget vs. actual comparisons across multiple countries. Features interactive charts for budget, profit, and achievement metrics.",
    image: "/images/audit-report.png",
    tags: ["Power BI", "DAX", "Financial Analytics", "Multi-Country"],
  },
  {
    title: "Department Analysis Dashboard",
    description: "Actual vs. Previous vs. Budget analysis by department with variance tracking. Includes OPEX monitoring, achievement percentages, and growth rate calculations across organizational hierarchies.",
    image: "/images/department-analysis.png",
    tags: ["Power BI", "Budget Analysis", "Variance Analysis"],
  },
  {
    title: "Balance Sheet Report",
    description: "Multi-period balance sheet visualization with hierarchical asset/liability breakdowns, equity tracking, and automated blank GL detection. Supports multiple layout views for management, audit, and IFRS18.",
    image: "/images/bs-report.png",
    tags: ["Power BI", "IFRS", "Financial Reporting"],
  },
  {
    title: "Staff Cost Analysis",
    description: "Enterprise-wide staff cost tracking across 6 countries with department and job title breakdowns. Features budget vs. actual comparisons, payroll analytics, and detailed GL-level cost allocation.",
    image: "/images/staff-cost-analysis.png",
    tags: ["Power BI", "HR Analytics", "Cost Management"],
  },
  {
    title: "Staff KPIs & Performance",
    description: "Employee performance evaluation system tracking 2,596 staff across departments. Features evaluation scoring by department with percentage breakdowns and individual performance cards.",
    image: "/images/staff-kpis.png",
    tags: ["Power BI", "KAYAN System", "Performance Management"],
  },
  {
    title: "Sales KPIs Dashboard",
    description: "Sales performance monitoring with target achievement tracking, financial goals, item targets, team goals, and expense targets. Features gauge charts and star-rating systems for quick assessment.",
    image: "/images/sales-kpis.png",
    tags: ["Power BI", "Sales Analytics", "KPI Framework"],
  },
  {
    title: "E-Commerce KPIs",
    description: "E-commerce performance evaluation across multiple countries with financial, team, technical, and customer goal tracking. Features donut charts for achievement visualization and category-based scoring.",
    image: "/images/ecommerce-kpis.png",
    tags: ["Power BI", "E-Commerce", "Multi-Country Analytics"],
  },
  {
    title: "Customer Analytics Dashboard",
    description: "Comprehensive customer analysis for Al Majed Oud across 6 countries, tracking 3M+ total customers with new vs. returning segmentation, loyalty program metrics, conversion rates by channel, and acquisition vs. retention KPIs with detailed country-level breakdowns.",
    image: "/images/customer-analysis.png",
    tags: ["Power BI", "Customer Analytics", "Loyalty Programs", "Multi-Country"],
  },
];

export function ProjectsSection() {
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);

  return (
    <section id="projects" className="py-24 px-6 bg-gradient-surface">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title="Featured Projects" subtitle="Enterprise dashboards and analytics solutions I've built" />

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 transition-all group"
            >
              <div
                className="aspect-video overflow-hidden bg-secondary cursor-pointer"
                onClick={() => setSelectedImage({ src: project.image, alt: project.title })}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-foreground mb-2 flex items-center gap-2">
                  {project.title}
                  <ExternalLink size={14} className="text-muted-foreground" />
                </h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-[90vw] max-h-[90vh] p-2 bg-background/95 border-border">
          {selectedImage && (
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="w-full h-full object-contain max-h-[85vh] rounded-lg"
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
