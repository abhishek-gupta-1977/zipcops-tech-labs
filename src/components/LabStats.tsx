import { Clock, BarChart3, BookOpen } from "lucide-react";

export const LabStats = () => {
  return (
    <div className="space-y-6">
      <div className="text-center border-b border-border/30 pb-4">
        <h1 className="text-3xl font-bold text-primary text-glow mb-2">JAVA</h1>
        <p className="text-sm text-muted-foreground">
          This course is provisioned by <span className="text-primary font-semibold">Zicops Labs</span>
        </p>
        <div className="flex justify-center space-x-6 mt-3 text-xs text-muted-foreground">
          <span>• Labs</span>
          <span>• Exercises</span>
          <span>• Do it Yourself</span>
        </div>
      </div>

      <div className="space-y-4">
        {/* Exercise Stats */}
        <div className="lab-panel p-4 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-foreground">EXERCISE</h3>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-bold text-primary">9</span>
              <span className="text-sm text-muted-foreground">completed out of 84.</span>
            </div>
          </div>
        </div>

        {/* Projects Stats */}
        <div className="lab-panel p-4 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <BarChart3 className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-foreground">PROJECTS</h3>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-bold text-primary">2</span>
              <span className="text-sm text-muted-foreground">completed out of 84.</span>
            </div>
          </div>
        </div>

        {/* Time Spent Stats */}
        <div className="lab-panel p-4 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <Clock className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-foreground">TIME SPENT</h3>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-bold text-primary">5</span>
              <span className="text-sm text-muted-foreground">completed out of 84.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="mt-8">
        <div className="flex justify-between text-xs text-muted-foreground mb-2">
          <span>Progress</span>
          <span>11%</span>
        </div>
        <div className="w-full bg-secondary rounded-full h-2">
          <div className="bg-gradient-to-r from-primary to-primary-glow h-2 rounded-full" style={{ width: '11%' }}></div>
        </div>
      </div>
    </div>
  );
};