@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');

@layer base {
  :root {
    --background: 40 33% 97%;
    --foreground: 160 20% 15%;

    --card: 0 0% 100%;
    --card-foreground: 160 20% 15%;

    --popover: 0 0% 100%;
    --popover-foreground: 160 20% 15%;

    --primary: 152 35% 45%;
    --primary-foreground: 0 0% 100%;

    --secondary: 40 30% 93%;
    --secondary-foreground: 160 20% 20%;

    --muted: 40 20% 94%;
    --muted-foreground: 160 10% 50%;

    --accent: 12 80% 62%;
    --accent-foreground: 0 0% 100%;

    --destructive: 0 72% 51%;
    --destructive-foreground: 0 0% 100%;

    --border: 40 20% 90%;
    --input: 40 20% 90%;
    --ring: 152 35% 45%;

    --radius: 0.75rem;

    --chart-green: 152 45% 50%;
    --chart-coral: 12 80% 62%;
    --chart-gold: 40 80% 55%;
    --chart-blue: 210 60% 55%;
    --chart-purple: 270 40% 60%;

    --sidebar-background: 0 0% 98%;
    --sidebar-foreground: 240 5.3% 26.1%;
    --sidebar-primary: 152 35% 45%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: 40 30% 93%;
    --sidebar-accent-foreground: 160 20% 20%;
    --sidebar-border: 40 20% 90%;
    --sidebar-ring: 152 35% 45%;
  }

  .dark {
    --background: 160 15% 8%;
    --foreground: 40 20% 95%;
    --card: 160 12% 12%;
    --card-foreground: 40 20% 95%;
    --popover: 160 12% 12%;
    --popover-foreground: 40 20% 95%;
    --primary: 152 40% 50%;
    --primary-foreground: 0 0% 100%;
    --secondary: 160 12% 16%;
    --secondary-foreground: 40 20% 90%;
    --muted: 160 10% 18%;
    --muted-foreground: 40 10% 60%;
    --accent: 12 80% 62%;
    --accent-foreground: 0 0% 100%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 0 0% 100%;
    --border: 160 10% 18%;
    --input: 160 10% 18%;
    --ring: 152 40% 50%;
    --sidebar-background: 160 12% 10%;
    --sidebar-foreground: 40 20% 90%;
    --sidebar-primary: 152 40% 50%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: 160 12% 16%;
    --sidebar-accent-foreground: 40 20% 90%;
    --sidebar-border: 160 10% 18%;
    --sidebar-ring: 152 40% 50%;
  }
}

@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply bg-background text-foreground font-sans antialiased;
    font-family: 'Plus Jakarta Sans', sans-serif;
  }
}

@layer utilities {
  .glass-card {
    @apply bg-card/80 backdrop-blur-sm border border-border/50 shadow-sm;
  }
  
  .gradient-primary {
    background: linear-gradient(135deg, hsl(152 35% 45%), hsl(170 40% 50%));
  }
  
  .gradient-accent {
    background: linear-gradient(135deg, hsl(12 80% 62%), hsl(25 85% 58%));
  }

  .gradient-hero {
    background: linear-gradient(135deg, hsl(152 35% 45%) 0%, hsl(170 40% 50%) 50%, hsl(152 45% 55%) 100%);
  }
}
