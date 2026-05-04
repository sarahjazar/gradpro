import DashboardLayout from "@/components/DashboardLayout";
import MealLog from "@/components/MealLog";

export default function MealsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Meal Log</h1>
          <p className="text-sm text-muted-foreground mt-1">Track everything you eat</p>
        </div>
        <MealLog />
      </div>
    </DashboardLayout>
  );
}
