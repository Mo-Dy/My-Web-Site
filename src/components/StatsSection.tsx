import { motion } from "framer-motion";

const stats = [
  { value: "7+", label: "Years of Experience" },
  { value: "20+", label: "Enterprise Dashboards" },
  { value: "500+", label: "GB Data Analyzed" },
  { value: "8+", label: "Departments Served" },
];

export function StatsSection() {
  return (
    <section className="py-16 px-6 border-y border-border">
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="text-center"
          >
            <div className="text-4xl md:text-5xl font-bold text-gradient-gold mb-2">{stat.value}</div>
            <div className="text-sm text-muted-foreground">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
