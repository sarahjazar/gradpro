import { motion } from "framer-motion";
import { Lightbulb, Star, Clock, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";

const recommendations = [
  {
    name: "Quinoa Buddha Bowl",
    desc: "Packed with protein and fiber to keep you full",
    calories: 450,
    time: "20 min",
    rating: 4.8,
    tags: ["High Protein", "Fiber Rich"],
    emoji: "🥗",
  },
  {
    name: "Overnight Oats",
    desc: "Easy meal prep breakfast with balanced macros",
    calories: 320,
    time: "5 min prep",
    rating: 4.9,
    tags: ["Meal Prep", "Breakfast"],
    emoji: "🥣",
  },
  {
    name: "Grilled Salmon Plate",
    desc: "Omega-3 rich dinner aligned with your protein goals",
    calories: 520,
    time: "25 min",
    rating: 4.7,
    tags: ["Omega-3", "Dinner"],
    emoji: "🐟",
  },
  {
    name: "Protein Energy Balls",
    desc: "Perfect pre-workout snack under 200 calories",
    calories: 180,
    time: "15 min",
    rating: 4.6,
    tags: ["Snack", "Pre-Workout"],
    emoji: "⚡",
  },
  {
    name: "Mediterranean Wrap",
    desc: "Light lunch with chickpeas and fresh veggies",
    calories: 380,
    time: "10 min",
    rating: 4.5,
    tags: ["Lunch", "Mediterranean"],
    emoji: "🌯",
  },
  {
    name: "Berry Smoothie Bowl",
    desc: "Antioxidant-packed breakfast with granola topping",
    calories: 290,
    time: "5 min",
    rating: 4.8,
    tags: ["Antioxidants", "Breakfast"],
    emoji: "🫐",
  },
];

export default function FoodRecommendations() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-chart-gold/20 flex items-center justify-center">
          <Lightbulb className="w-5 h-5 text-chart-gold" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground">Recommended For You</h1>
          <p className="text-sm text-muted-foreground">AI-curated meals based on your goals</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {recommendations.map((food, i) => (
          <motion.div
            key={food.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass-card rounded-2xl p-5 flex flex-col"
          >
            <div className="text-4xl mb-3">{food.emoji}</div>
            <h3 className="text-base font-semibold text-foreground">{food.name}</h3>
            <p className="text-sm text-muted-foreground mt-1 flex-1">{food.desc}</p>
            <div className="flex items-center gap-3 mt-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Flame className="w-3 h-3 text-accent" />
                {food.calories} kcal
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {food.time}
              </span>
              <span className="flex items-center gap-1">
                <Star className="w-3 h-3 text-chart-gold" />
                {food.rating}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {food.tags.map((tag) => (
                <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
                  {tag}
                </span>
              ))}
            </div>
            <Button variant="outline" size="sm" className="mt-4 w-full">
              Add to Meal Plan
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
