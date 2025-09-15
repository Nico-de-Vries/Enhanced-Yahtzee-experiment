
import React from 'react';
import { ScoreCategory, Scores, ScoreTotals } from '../types';
import { UPPER_SECTION, LOWER_SECTION } from '../constants';

interface ScorecardProps {
  playerName: string;
  scores: Scores;
  totals: ScoreTotals;
  potentialScores: Scores;
  onSelectCategory: (category: ScoreCategory) => void;
  isCurrentPlayer: boolean;
}

const ScoreRow: React.FC<{
  category: ScoreCategory;
  score: number | null;
  potentialScore: number | null;
  onClick: () => void;
  isSelectable: boolean;
}> = ({ category, score, potentialScore, onClick, isSelectable }) => {
  const isScored = score !== null;
  const canSelect = isSelectable && !isScored;

  return (
    <tr
      className={`transition-colors duration-200 ${canSelect ? 'cursor-pointer hover:bg-slate-600/50' : ''}`}
      onClick={canSelect ? onClick : undefined}
    >
      <td className={`py-2 px-3 sm:px-4 font-semibold ${isScored ? 'text-slate-400' : 'text-slate-200'}`}>{category}</td>
      <td className="py-2 px-3 sm:px-4 text-right">
        {isScored ? (
          <span className="font-bold text-lg text-white">{score}</span>
        ) : (
          canSelect && potentialScore !== null && <span className="font-bold text-lg text-cyan-400 opacity-75">{potentialScore}</span>
        )}
      </td>
    </tr>
  );
};

const TotalRow: React.FC<{ label: string; value: number | string; isEmphasized?: boolean }> = ({ label, value, isEmphasized }) => (
  <tr className={isEmphasized ? "font-bold bg-slate-900/50" : ""}>
    <td className={`py-2 px-3 sm:px-4 ${isEmphasized ? "text-cyan-300" : "text-slate-300"}`}>{label}</td>
    <td className={`py-2 px-3 sm:px-4 text-right text-lg ${isEmphasized ? "text-cyan-300" : "text-white"}`}>{value}</td>
  </tr>
);


const Scorecard: React.FC<ScorecardProps> = ({ playerName, scores, totals, potentialScores, onSelectCategory, isCurrentPlayer }) => {
  return (
    <div className={`bg-slate-800/50 p-4 sm:p-6 rounded-2xl shadow-lg border-2 transition-all duration-300 ${isCurrentPlayer ? 'border-cyan-500' : 'border-slate-700'}`}>
      <h3 className={`text-2xl font-bold text-center mb-4 truncate ${isCurrentPlayer ? 'text-cyan-400' : 'text-slate-200'}`}>{playerName}</h3>
      <table className="w-full text-sm sm:text-base">
        <thead className="border-b-2 border-slate-600">
          <tr>
            <th className="py-2 px-3 sm:px-4 text-left font-semibold text-slate-400">Category</th>
            <th className="py-2 px-3 sm:px-4 text-right font-semibold text-slate-400">Score</th>
          </tr>
        </thead>
        <tbody>
          {/* Upper Section */}
          {UPPER_SECTION.map(cat => (
            <ScoreRow 
              key={cat}
              category={cat}
              score={scores[cat]}
              potentialScore={potentialScores[cat]}
              onClick={() => onSelectCategory(cat)}
              isSelectable={isCurrentPlayer}
            />
          ))}
          <TotalRow label="Upper Score" value={totals.upperScore} />
          <TotalRow label="Bonus" value={totals.bonus} />
          <TotalRow label="Upper Total" value={totals.upperTotal} isEmphasized />

          {/* Lower Section */}
          {LOWER_SECTION.map(cat => (
             <ScoreRow 
              key={cat}
              category={cat}
              score={scores[cat]}
              potentialScore={potentialScores[cat]}
              onClick={() => onSelectCategory(cat)}
              isSelectable={isCurrentPlayer}
            />
          ))}
          <TotalRow label="Lower Total" value={totals.lowerTotal} isEmphasized />
          <TotalRow label="Yahtzee Bonus" value={totals.yahtzeeBonus} />
        </tbody>
        <tfoot>
          <tr className="border-t-4 border-slate-600">
            <td className="pt-4 pb-2 px-3 sm:px-4 text-xl font-bold text-cyan-400">Grand Total</td>
            <td className="pt-4 pb-2 px-3 sm:px-4 text-right text-2xl font-bold text-cyan-400">{totals.grandTotal}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};

export default Scorecard;
