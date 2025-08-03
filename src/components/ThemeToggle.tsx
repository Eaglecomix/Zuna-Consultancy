import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Button
        variant="outline"
        size="icon"
        className="w-10 h-10 border-border/50 bg-background/50 backdrop-blur-sm hover:bg-background/80"
      >
        <Sun className="h-4 w-4" />
      </Button>
    );
  }

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="w-10 h-10 border-border/50 bg-background/50 backdrop-blur-sm hover:bg-accent/80 transition-all duration-300 hover:scale-105"
    >
      {theme === "dark" ? (
        <Sun className="h-4 w-4 text-foreground transition-all duration-300 hover:text-accent" />
      ) : (
        <Moon className="h-4 w-4 text-foreground transition-all duration-300 hover:text-accent" />
      )}
    </Button>
  );
};

export default ThemeToggle;