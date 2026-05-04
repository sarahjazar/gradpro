import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface Meal {
  id: string;
  name: string;
  calories: number;
  time: string;
  category: "breakfast" | "lunch" | "dinner" | "snack";
}

const initialMeals: Meal[] = [
  { id: "1", name: "Greek Yogurt & Berries", calories: 250, time: "8:00 AM", category: "breakfast" },
  { id: "2", name: "Grilled Chicken Salad", calories: 420, time: "12:30 PM", category: "lunch" },
  { id: "3", name: "Protein Smoothie", calories: 180, time: "3:00 PM", category: "snack" },
  { id: "4", name: "Salmon & Quinoa Bowl", calories: 600, time: "7:00 PM", category: "dinner" },
];

const categoryColors: Record<string, string> = {
  breakfast: "bg-chart-gold/15 text-chart-gold",
  lunch: "bg-primary/10 text-primary",
  dinner: "bg-accent/15 text-accent",
  snack: "bg-chart-purple/15 text-chart-purple",
};

export default function MealLog() {
  const [meals, setMeals] = useState<Meal[]>(initialMeals);
  const [open, setOpen] = useState(false);
  const [newMeal, setNewMeal] = useState({ name: "", calories: "", category: "snack" });

  const addMeal = () => {
    if (!newMeal.name || !newMeal.calories) return;
    const now = new Date();
    setMeals((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        name: newMeal.name,
        calories: Number(newMeal.calories),
        time: now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        category: newMeal.category as Meal["category"],
      },
    ]);
    setNewMeal({ name: "", calories: "", category: "snack" });
    setOpen(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="glass-card rounded-2xl p-6"
    >
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold text-foreground">Today's Meals</h2>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gradient-primary text-primary-foreground border-0 gap-1">
              <Plus className="w-4 h-4" />
              Add Meal
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Log a Meal</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-2">
              <Input
                placeholder="What did you eat?"
                value={newMeal.name}
                onChange={(e) => setNewMeal({ ...newMeal, name: e.target.value })}
              />
              <Input
                type="number"
                placeholder="Calories"
                value={newMeal.calories}
                onChange={(e) => setNewMeal({ ...newMeal, calories: e.target.value })}
              />
              <div className="flex gap-2">
                {["breakfast", "lunch", "dinner", "snack"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setNewMeal({ ...newMeal, category: cat })}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-colors ${
                      newMeal.category === cat
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <Button onClick={addMeal} className="w-full gradient-primary text-primary-foreground border-0">
                Log Meal
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-3">
        {meals.map((meal, i) => (
          <motion.div
            key={meal.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center justify-between p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize ${categoryColors[meal.category]}`}>
                {meal.category}
              </span>
              <div>
                <p className="text-sm font-medium text-foreground">{meal.name}</p>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  {meal.time}
                </div>
              </div>
            </div>
            <span className="text-sm font-semibold text-foreground">{meal.calories} kcal</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
