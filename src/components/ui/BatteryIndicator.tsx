import React from 'react';

const BatteryIndicator = ({ percentage }) => {
  const blocks = 5; // Total number of blocks in the battery
  const filledBlocks = Math.ceil((percentage / 100) * blocks);
  const color = percentage > 20 ? 'bg-primary' : 'bg-destructive';

  const blockClass = "w-full h-4 border border-secondary transition-colors duration-500"; 

  return (
    <div className="flex flex-col items-center space-y-1">
      <div className="w-6 h-2 bg-primary rounded-t-sm" />

      <div className="flex flex-col-reverse w-16 h-24 border-2 border-primary rounded-md p-1"> 
        {[...Array(blocks)].map((_, i) => (
          <div
            key={i}
            className={`${blockClass} ${i < filledBlocks ? color : 'bg-transparent'}`}
          />
        ))}
      </div>
    </div>
  );
};

export default BatteryIndicator;