import { useEffect, useState } from "react";

const LoadingScreen = ({ onLoadingComplete }: { onLoadingComplete: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress === 100) {
          clearInterval(timer);
          setTimeout(onLoadingComplete, 500);
          return 100;
        }
        const diff = Math.random() * 10;
        return Math.min(oldProgress + diff, 100);
      });
    }, 100);

    return () => {
      clearInterval(timer);
    };
  }, [onLoadingComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-navy-dark via-navy to-navy-light">
      <div className="text-center">
        <div className="mb-8">
          <h1 className="font-playfair text-4xl md:text-6xl font-bold text-white mb-2">
            Zuna Consultancy
          </h1>
          <p className="text-gold-light text-lg md:text-xl font-inter">
            Your Business Setup Partner in Dubai
          </p>
        </div>
        
        <div className="w-64 mx-auto">
          <div className="bg-white/20 rounded-full h-2 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-gold-dark to-gold-light transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-white/80 mt-4 font-inter text-sm">
            Loading {Math.round(progress)}%
          </p>
        </div>

        <div className="mt-8 flex justify-center space-x-2">
          <div className="w-2 h-2 bg-gold rounded-full animate-pulse"></div>
          <div className="w-2 h-2 bg-gold-light rounded-full animate-pulse delay-75"></div>
          <div className="w-2 h-2 bg-gold-dark rounded-full animate-pulse delay-150"></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;