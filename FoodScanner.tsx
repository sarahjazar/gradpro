import { motion } from "framer-motion";
import { Flame, Droplets, Beef, Wheat } from "lucide-react";

const macros = [
  { label: "Calories", value: 1450, goal: 2100, unit: "kcal", icon: Flame, color: "text-accent" },
  { label: "Protein", value: 85, goal: 140, unit: "g", icon: Beef, color: "text-chart-blue" },
  { label: "Carbs", value: 160, goal: 250, unit: "g", icon: Wheat, color: "text-chart-gold" },
  { label: "Water", value: 5, goal: 8, unit: "cups", icon: Droplets, color: "text-chart-blue" },
];

export default function CalorieSummary() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {macros.map((macro, i) => {
        const pct = Math.round((macro.value / macro.goal) * 100);
        return (
          <motion.div
            key={macro.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card rounded-2xl p-5"
          >
            <div className="flex items-center gap-2 mb-3">
              <macro.icon className={`w-5 h-5 ${macro.color}`} />
              <span className="text-sm text-muted-foreground font-medium">{macro.label}</span>
            </div>
            <p className="text-2xl font-bold text-foreground">
              {macro.value}
              <span className="text-sm font-normal text-muted-foreground ml-1">{macro.unit}</span>
            </p>
            <div className="mt-3 h-2 bg-muted rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(pct, 100)}%` }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="h-full rounded-full gradient-primary"
              />
            </div>
            <p className="text-xs text-muted-foreground mt-1">{pct}% of daily goal</p>
          </motion.div>
        );
      })}
    </div>
  );
}
