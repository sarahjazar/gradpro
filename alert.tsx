import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

const calorieData = [
  { day: "Mon", calories: 1850, goal: 2100 },
  { day: "Tue", calories: 2050, goal: 2100 },
  { day: "Wed", calories: 1920, goal: 2100 },
  { day: "Thu", calories: 1780, goal: 2100 },
  { day: "Fri", calories: 2200, goal: 2100 },
  { day: "Sat", calories: 1950, goal: 2100 },
  { day: "Sun", calories: 1450, goal: 2100 },
];

const weightData = [
  { week: "W1", weight: 82 },
  { week: "W2", weight: 81.5 },
  { week: "W3", weight: 81.2 },
  { week: "W4", weight: 80.8 },
  { week: "W5", weight: 80.3 },
  { week: "W6", weight: 79.9 },
  { week: "W7", weight: 79.5 },
  { week: "W8", weight: 79.1 },
];

export default function ProgressChart() {
  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card rounded-2xl p-6"
      >
        <h2 className="text-lg font-semibold text-foreground mb-4">Weekly Calories</h2>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={calorieData}>
            <defs>
              <linearGradient id="calGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(152 35% 45%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(152 35% 45%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(40 20% 90%)" />
            <XAxis dataKey="day" tick={{ fontSize: 12, fill: "hsl(160 10% 50%)" }} />
            <YAxis tick={{ fontSize: 12, fill: "hsl(160 10% 50%)" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(0 0% 100%)",
                border: "1px solid hsl(40 20% 90%)",
                borderRadius: 12,
                fontSize: 13,
              }}
            />
            <Area
              type="monotone"
              dataKey="calories"
              stroke="hsl(152 35% 45%)"
              strokeWidth={2}
              fill="url(#calGrad)"
            />
            <Line type="monotone" dataKey="goal" stroke="hsl(12 80% 62%)" strokeDasharray="5 5" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-card rounded-2xl p-6"
      >
        <h2 className="text-lg font-semibold text-foreground mb-4">Weight Progress</h2>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={weightData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(40 20% 90%)" />
            <XAxis dataKey="week" tick={{ fontSize: 12, fill: "hsl(160 10% 50%)" }} />
            <YAxis domain={["dataMin - 1", "dataMax + 1"]} tick={{ fontSize: 12, fill: "hsl(160 10% 50%)" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(0 0% 100%)",
                border: "1px solid hsl(40 20% 90%)",
                borderRadius: 12,
                fontSize: 13,
              }}
            />
            <Line
              type="monotone"
              dataKey="weight"
              stroke="hsl(12 80% 62%)"
              strokeWidth={2.5}
              dot={{ fill: "hsl(12 80% 62%)", r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
}
