import React, { useState } from 'react';
import { CheckCircle2, HelpCircle } from 'lucide-react';
import { MathText } from '../math/MathText';

interface RadicalPreset {
  id: string;
  label: string;
  needFixTwo: boolean;
  fixedForm: string;
  sumTarget: number;
  prodTarget: number;
  sign: '+' | '-';
  answerA: number;
  answerB: number;
  finalLatex: string;
}

const PRESETS: RadicalPreset[] = [
  {
    id: 'r1',
    label: '\\sqrt{8 + 2\\sqrt{15}}',
    needFixTwo: false,
    fixedForm: '\\sqrt{8 + 2\\sqrt{15}}',
    sumTarget: 8,
    prodTarget: 15,
    sign: '+',
    answerA: 5,
    answerB: 3,
    finalLatex: '\\sqrt{5} + \\sqrt{3}',
  },
  {
    id: 'r2',
    label: '\\sqrt{10 - \\sqrt{96}}',
    needFixTwo: true,
    fixedForm: '\\sqrt{10 - 2\\sqrt{24}}',
    sumTarget: 10,
    prodTarget: 24,
    sign: '-',
    answerA: 6,
    answerB: 4,
    finalLatex: '\\sqrt{6} - \\sqrt{4} = \\sqrt{6} - 2',
  },
  {
    id: 'r3',
    label: '\\sqrt{7 - 4\\sqrt{3}}',
    needFixTwo: true,
    fixedForm: '\\sqrt{7 - 2\\sqrt{12}}',
    sumTarget: 7,
    prodTarget: 12,
    sign: '-',
    answerA: 4,
    answerB: 3,
    finalLatex: '\\sqrt{4} - \\sqrt{3} = 2 - \\sqrt{3}',
  },
];

export const DoubleRadicalLab: React.FC = () => {
  const [presetIdx, setPresetIdx] = useState(0);
  const [pickA, setPickA] = useState(5);
  const [pickB, setPickB] = useState(3);
  const [twoFixed, setTwoFixed] = useState(false);

  const preset = PRESETS[presetIdx];
  const isTwoReady = !preset.needFixTwo || twoFixed;
  const big = Math.max(pickA, pickB);
  const small = Math.min(pickA, pickB);
  const currentSum = big + small;
  const currentProd = big * small;
  const isMatched =
    isTwoReady && currentSum === preset.sumTarget && currentProd === preset.prodTarget;

  const handleSelectPreset = (idx: number) => {
    setPresetIdx(idx);
    setTwoFixed(false);
    setPickA(4);
    setPickB(2);
  };

  return (
    <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-100 px-2 py-0.5 rounded">
            互動家教白板
          </span>
          <h4 className="text-sm sm:text-base font-bold text-slate-800 mt-1">
            雙重根號配對實驗室（「前留 2、找和與積、大減小」）
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => handleSelectPreset(i)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition ${
                i === presetIdx
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <MathText text={`$${p.label}$`} />
            </button>
          ))}
        </div>
      </div>

      {/* 步驟 1：湊出 2 */}
      <div className="rounded-lg bg-white border border-slate-200 p-3 mb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs sm:text-sm text-slate-700">
            <span className="font-bold text-slate-900">第 1 關（檢查鑰匙 2）：</span>
            {preset.needFixTwo ? (
              isTwoReady ? (
                <span className="text-emerald-700 font-semibold">
                  已完成變形：<MathText text={`$${preset.label} = ${preset.fixedForm}$`} />
                </span>
              ) : (
                <span>
                  題目 <MathText text={`$${preset.label}$`} /> 內層根號前還不是 $2$，點擊右方按鈕整理出 $2$！
                </span>
              )
            ) : (
              <span className="text-emerald-700 font-semibold">
                <MathText text={`$${preset.fixedForm}$`} /> 前面已經剛好是 $2$ 了！
              </span>
            )}
          </div>
          {preset.needFixTwo && !isTwoReady && (
            <button
              type="button"
              onClick={() => setTwoFixed(true)}
              className="px-3 py-1.5 rounded-lg bg-amber-500 text-white text-xs font-bold hover:bg-amber-600 transition"
            >
              點我湊出係數 2
            </button>
          )}
        </div>
      </div>

      {/* 步驟 2：猜兩個正數 */}
      <div className="rounded-lg bg-white border border-slate-200 p-3">
        <div className="text-xs sm:text-sm font-bold text-slate-900 mb-2">
          第 2 關（配對目標）：找兩正數 <MathText text="$a \ge b$" /> 使
          <span className="ml-1 text-blue-700">
            <MathText text={`$a+b=${preset.sumTarget}$`} />
          </span>{' '}
          且{' '}
          <span className="text-amber-700">
            <MathText text={`$a\\times b=${preset.prodTarget}$`} />
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          <div className="flex items-center gap-2 bg-slate-50 rounded-lg px-3 py-2 border border-slate-200">
            <span className="text-xs font-bold text-slate-600">數字一：</span>
            <input
              type="range"
              min={1}
              max={9}
              step={1}
              value={pickA}
              onChange={(e) => setPickA(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
            <span className="font-mono font-bold text-blue-700 w-5 text-right">{pickA}</span>
          </div>
          <div className="flex items-center gap-2 bg-slate-50 rounded-lg px-3 py-2 border border-slate-200">
            <span className="text-xs font-bold text-slate-600">數字二：</span>
            <input
              type="range"
              min={1}
              max={9}
              step={1}
              value={pickB}
              onChange={(e) => setPickB(Number(e.target.value))}
              className="w-full accent-amber-600"
            />
            <span className="font-mono font-bold text-amber-700 w-5 text-right">{pickB}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg p-2.5 border bg-slate-50 border-slate-200 text-xs sm:text-sm">
          <div>
            目前組合：<strong>{big}</strong> 與 <strong>{small}</strong> →{' '}
            <span className={currentSum === preset.sumTarget ? 'text-emerald-700 font-bold' : 'text-slate-600'}>
              和 = {currentSum}
            </span>
            、{' '}
            <span className={currentProd === preset.prodTarget ? 'text-emerald-700 font-bold' : 'text-slate-600'}>
              積 = {currentProd}
            </span>
          </div>
          {isMatched ? (
            <div className="inline-flex items-center gap-1.5 text-emerald-700 font-bold">
              <CheckCircle2 className="w-4 h-4" />
              <span>
                配對成功！<MathText text={`$${preset.finalLatex}$`} />
              </span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-1 text-slate-500">
              <HelpCircle className="w-4 h-4" />
              <span>{isTwoReady ? '再調整看看兩個數字' : '請先完成第 1 關湊出 2'}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
