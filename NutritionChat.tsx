import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Camera, Upload, Sparkles, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DetectedFood {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  confidence: number;
}

export default function FoodScanner() {
  const [image, setImage] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<DetectedFood | null>(null);
  const [logged, setLogged] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setImage(ev.target?.result as string);
      setResult(null);
      setLogged(false);
    };
    reader.readAsDataURL(file);
  };

  const scan = () => {
    setScanning(true);
    setTimeout(() => {
      setResult({
        name: "Grilled Chicken Breast with Rice",
        calories: 480,
        protein: 42,
        carbs: 52,
        fat: 8,
        confidence: 94,
      });
      setScanning(false);
    }, 2000);
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl gradient-accent flex items-center justify-center">
          <Camera className="w-5 h-5 text-accent-foreground" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground">Scan Food</h1>
          <p className="text-sm text-muted-foreground">Upload a photo and AI detects the nutrition</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Upload area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-6"
        >
          <input type="file" accept="image/*" ref={inputRef} className="hidden" onChange={handleUpload} />
          {!image ? (
            <button
              onClick={() => inputRef.current?.click()}
              className="w-full aspect-square border-2 border-dashed border-border rounded-2xl flex flex-col items-center justify-center gap-3 text-muted-foreground hover:border-primary hover:text-primary transition-colors"
            >
              <Upload className="w-10 h-10" />
              <p className="text-sm font-medium">Click to upload a food photo</p>
              <p className="text-xs">JPG, PNG up to 10MB</p>
            </button>
          ) : (
            <div className="space-y-4">
              <img src={image} alt="Food" className="w-full aspect-square object-cover rounded-xl" />
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" onClick={() => inputRef.current?.click()}>
                  Change Photo
                </Button>
                <Button
                  onClick={scan}
                  disabled={scanning}
                  className="flex-1 gradient-primary text-primary-foreground border-0"
                >
                  {scanning ? (
                    <span className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 animate-spin" />
                      Scanning...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      Analyze Food
                    </span>
                  )}
                </Button>
              </div>
            </div>
          )}
        </motion.div>

        {/* Results */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-2xl p-6"
        >
          {!result ? (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground gap-3">
              <Camera className="w-12 h-12 opacity-30" />
              <p className="text-sm">Upload and scan a food photo to see nutrition info</p>
            </div>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
              <div>
                <h3 className="text-lg font-semibold text-foreground">{result.name}</h3>
                <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">
                  {result.confidence}% confidence
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Calories", value: `${result.calories} kcal`, accent: true },
                  { label: "Protein", value: `${result.protein}g` },
                  { label: "Carbs", value: `${result.carbs}g` },
                  { label: "Fat", value: `${result.fat}g` },
                ].map((item) => (
                  <div key={item.label} className="bg-muted/50 rounded-xl p-3 text-center">
                    <p className="text-xs text-muted-foreground">{item.label}</p>
                    <p className={`text-lg font-bold ${item.accent ? "text-accent" : "text-foreground"}`}>
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
              <Button
                onClick={() => setLogged(true)}
                disabled={logged}
                className="w-full gradient-primary text-primary-foreground border-0"
              >
                {logged ? (
                  <span className="flex items-center gap-2"><Check className="w-4 h-4" /> Logged!</span>
                ) : (
                  "Log This Meal"
                )}
              </Button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
