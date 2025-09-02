import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LabStats } from "./LabStats";
import { LabDashboard } from "./LabDashboard";
import { Fingerprint, Timer, Lock } from "lucide-react";
import BatteryIndicator from "./ui/BatteryIndicator"; // Import the new component

const CORRECT_PASSWORD = "lab123";
const TOTAL_TIME_MINUTES = 10;

export const LabAccessGate = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [remainingTime, setRemainingTime] = useState(TOTAL_TIME_MINUTES * 60); // in seconds
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [fadeOutDialpad, setFadeOutDialpad] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isAuthenticated && remainingTime > 0) {
      timer = setInterval(() => {
        setRemainingTime((prev) => {
          if (prev <= 1) {
            setIsAuthenticated(false);
            setDoorsOpen(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isAuthenticated, remainingTime]);

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (remainingTime <= 0) {
      setError("Your allocated time has been exhausted.");
      return;
    }

    if (password === CORRECT_PASSWORD) {
      setError("");
      setIsUnlocking(true);
      
      setTimeout(() => {
        setDoorsOpen(true);
      }, 1000);

      setFadeOutDialpad(true);
      
      setTimeout(() => {
        setIsAuthenticated(true);
        setIsUnlocking(false);
      }, 2500);
    } else {
      setError("Incorrect password.");
      setPassword("");
    }
  };

  const handleExit = () => {
    setIsAuthenticated(false);
    setDoorsOpen(false);
    setPassword("");
    setFadeOutDialpad(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const totalTimeInSeconds = TOTAL_TIME_MINUTES * 60;
  const batteryPercentage = Math.round((remainingTime / totalTimeInSeconds) * 100);

  if (isAuthenticated) {
    return <LabDashboard remainingTime={remainingTime} onExit={handleExit} />;
  }

  return (
    <div className="min-h-screen flex relative overflow-hidden">
      {/* Circuit Background Lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="lab-circuit-line absolute top-1/4 w-full h-0.5 opacity-30" />
        <div className="lab-circuit-line absolute top-3/4 w-full h-0.5 opacity-30" style={{ animationDelay: '1s' }} />
        <div className="lab-circuit-line absolute left-1/4 h-full w-0.5 opacity-30" style={{ animationDelay: '2s' }} />
      </div>

      {/* Left Sidebar - Lab Stats */}
      <div className="w-80 p-6 lab-panel m-4">
        <LabStats />
      </div>

      {/* Central Access Gate */}
      <div className="flex-1 flex items-center justify-center relative">
        {/* Sliding Doors */}
        <div className={`lab-door left-0 ${doorsOpen ? 'open-left' : ''}`} />
        <div className={`lab-door right-0 ${doorsOpen ? 'open-right' : ''} border-l-2 border-r-0`} />
        
        {/* Central Unlock Circle */}
        <div className="lab-unlock-circle w-96 h-96 flex flex-col items-center justify-center relative z-10">
          {isUnlocking && (
            <div className="absolute inset-0 lab-unlock-animation bg-gradient-to-r from-primary/20 to-primary-glow/20 rounded-full" />
          )}
          
          <div className={`text-center space-y-6 transition-all duration-1000 ease-in-out ${fadeOutDialpad ? 'opacity-0 transform scale-0' : ''}`}>
            <div className="flex justify-center">
              <Fingerprint className="w-16 h-16 text-primary lab-fingerprint" />
            </div>
            
            <h2 className="text-xl font-semibold text-primary text-glow">
              Enter Your Zicops Password
            </h2>
            
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div className="relative">
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-64 bg-input/50 border-primary/30 text-center text-lg tracking-widest lab-glow focus:border-primary"
                  disabled={isUnlocking}
                />
              </div>
              
              <Button 
                type="submit" 
                variant="default"
                className="w-32 bg-primary hover:bg-primary-glow text-primary-foreground font-semibold lab-glow"
                disabled={isUnlocking || remainingTime <= 0}
              >
                {isUnlocking ? (
                  <div className="flex items-center space-x-2">
                    <Lock className="w-4 h-4 animate-spin" />
                    <span>Unlocking...</span>
                  </div>
                ) : (
                  "Enter Lab"
                )}
              </Button>
            </form>
            
            {error && (
              <p className="text-destructive text-sm font-medium animate-pulse">
                {error}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Right Sidebar - Time Display */}
      <div className="w-80 p-6 lab-panel m-4 flex flex-col justify-center">
        <div className="text-center space-y-4">
          <BatteryIndicator percentage={batteryPercentage} /> {/* Add the battery indicator here */}
          
          <div className="flex items-center justify-center space-x-2 text-primary">
            <Timer className="w-8 h-8" />
            <span className="text-sm font-medium">TIME REMAINING</span>
          </div>
          
          <div className={`text-6xl font-bold ${remainingTime <= 60 ? 'text-destructive timer-warning' : 'text-primary'}`}>
            {formatTime(remainingTime)}
          </div>
          
          <div className="text-sm text-muted-foreground">
            out of {TOTAL_TIME_MINUTES} Min
          </div>
          
          {remainingTime <= 0 && (
            <div className="text-destructive text-sm font-medium border border-destructive/30 rounded-lg p-3 bg-destructive/10">
              Time allocation exhausted
            </div>
          )}
        </div>
      </div>
    </div>
  );
};