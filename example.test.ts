import { motion } from "framer-motion";
import DashboardLayout from "@/components/DashboardLayout";
import CalorieSummary from "@/components/CalorieSummary";
import MealLog from "@/components/MealLog";
import ProgressChart from "@/components/ProgressChart";

export default function Dashboard() {
  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Good afternoon, Alex 👋</h1>
          <p className="text-sm text-muted-foreground mt-1">Here's your nutrition overview for today</p>
        </div>
        <CalorieSummary />
        <div className="grid lg:grid-cols-1 gap-6">
          <MealLog />
        </div>
        <ProgressChart />
      </motion.div>
    </DashboardLayout>
  );
}
