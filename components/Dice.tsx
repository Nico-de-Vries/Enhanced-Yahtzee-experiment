
import React from 'react';

interface DiceProps {
  value: number;
  isKept: boolean;
  isSelected?: boolean;
  onClick: () => void;
  canKeep: boolean;
  canSelect?: boolean;
}

const Dot: React.FC<{ gridArea: string; isKept: boolean }> = ({ gridArea, isKept }) => (
  <div
    style={{ gridArea }}
    className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full place-self-center ${
      isKept ? 'bg-white' : 'bg-slate-800'
    }`}
  />
);


const Dice: React.FC<DiceProps> = ({ value, isKept, isSelected, onClick, canKeep, canSelect }) => {
  const isClickable = canKeep || canSelect;

  const dieClasses = `
    relative w-14 h-14 sm:w-16 sm:h-16 rounded-lg flex items-center justify-center
    shadow-lg transition-all duration-300 ease-in-out
    transform perspective(1000px)
    ${isClickable ? 'cursor-pointer' : 'cursor-default'}
    ${isKept 
      ? 'bg-cyan-500 border-2 border-cyan-300 text-white' 
      : 'bg-slate-100 border-2 border-slate-300 text-slate-800 hover:bg-slate-200'
    }
    ${isSelected ? 'ring-4 ring-yellow-400 ring-offset-2 ring-offset-slate-900' : ''}
  `;

  const renderDots = () => {
    switch (value) {
      case 1:
        return <Dot gridArea="2 / 2" isKept={isKept} />;
      case 2:
        return (
          <>
            <Dot gridArea="1 / 1" isKept={isKept} />
            <Dot gridArea="3 / 3" isKept={isKept} />
          </>
        );
      case 3:
        return (
          <>
            <Dot gridArea="1 / 1" isKept={isKept} />
            <Dot gridArea="2 / 2" isKept={isKept} />
            <Dot gridArea="3 / 3" isKept={isKept} />
          </>
        );
      case 4:
        return (
          <>
            <Dot gridArea="1 / 1" isKept={isKept} />
            <Dot gridArea="1 / 3" isKept={isKept} />
            <Dot gridArea="3 / 1" isKept={isKept} />
            <Dot gridArea="3 / 3" isKept={isKept} />
          </>
        );
      case 5:
        return (
          <>
            <Dot gridArea="1 / 1" isKept={isKept} />
            <Dot gridArea="1 / 3" isKept={isKept} />
            <Dot gridArea="2 / 2" isKept={isKept} />
            <Dot gridArea="3 / 1" isKept={isKept} />
            <Dot gridArea="3 / 3" isKept={isKept} />
          </>
        );
      case 6:
        return (
          <>
            <Dot gridArea="1 / 1" isKept={isKept} />
            <Dot gridArea="1 / 3" isKept={isKept} />
            <Dot gridArea="2 / 1" isKept={isKept} />
            <Dot gridArea="2 / 3" isKept={isKept} />
            <Dot gridArea="3 / 1" isKept={isKept} />
            <Dot gridArea="3 / 3" isKept={isKept} />
          </>
        );
      default:
        return null;
    }
  };


  return (
    <div className={dieClasses} onClick={isClickable ? onClick : undefined} aria-label={`Dice showing ${value}`}>
      <div className="w-full h-full grid grid-cols-3 grid-rows-3 p-1 sm:p-1.5">
          {renderDots()}
      </div>
    </div>
  );
};

export default Dice;
