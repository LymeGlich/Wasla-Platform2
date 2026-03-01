import { Loader2 } from "lucide-react";

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4 text-primary animate-pulse">
        <Loader2 className="h-12 w-12 animate-spin" />
        <p className="text-lg font-semibold text-foreground">Loading Wasla...</p>
      </div>
    </div>
  );
}
