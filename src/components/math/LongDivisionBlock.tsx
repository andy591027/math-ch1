import React from 'react';
import type { VerticalBlock } from '../../types/curriculum';

interface LongDivisionBlockProps {
  block: VerticalBlock;
}

export const LongDivisionBlock: React.FC<LongDivisionBlockProps> = ({ block }) => {
  return (
    <div className="mt-2.5 rounded-lg border border-slate-200 bg-slate-900 text-slate-100 p-3 shadow-inner">
      <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5 pb-1 border-b border-slate-700/70">
        <span className="font-medium tracking-wide">{block.caption}</span>
        <span className="px-1.5 py-0.5 rounded bg-slate-800 text-amber-300 font-mono text-[11px]">
          {block.type === 'long-division'
            ? '直式長除法'
            : block.type === 'synthetic-division'
              ? '綜合除法'
              : '直式對齊相減'}
        </span>
      </div>
      <pre className="font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto whitespace-pre text-emerald-100">
        {block.lines.map((line, i) => {
          const isHighlight = line.includes('←');
          return (
            <div
              key={i}
              className={
                isHighlight
                  ? 'bg-amber-500/20 text-amber-200 font-semibold rounded px-1 -mx-1'
                  : undefined
              }
            >
              {line}
            </div>
          );
        })}
      </pre>
      {block.highlightNote && (
        <p className="mt-2 text-xs text-amber-300 border-t border-slate-700/70 pt-1.5">
          💡 {block.highlightNote}
        </p>
      )}
    </div>
  );
};
