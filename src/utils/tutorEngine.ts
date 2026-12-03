import type { ConceptUnit, ProblemItem, TutorContextPayload } from '../types/curriculum';

export type QuickActionType = 'simpler' | 'next-hint' | 'find-error' | 'traps';

export interface TutorMessage {
  id: string;
  role: 'user' | 'tutor';
  text: string;
  mode: 'offline' | 'gemini';
  timestamp: number;
}

export function buildOfflineTutorReply(
  action: QuickActionType | 'free',
  userInput: string,
  context: TutorContextPayload,
  concepts: ConceptUnit[],
  problems: ProblemItem[]
): string {
  const concept = concepts.find((c) => c.id === context.id) || concepts.find((c) => {
    const prob = problems.find((p) => p.id === context.id);
    return prob ? c.id === prob.relatedConceptId : false;
  });

  const problem = problems.find((p) => p.id === context.id);

  // 1. 快捷按鈕處理
  if (action === 'simpler') {
    if (problem && context.stepNumber) {
      const step = problem.steps.find((s) => s.stepNumber === context.stepNumber);
      if (step) {
        return `沒問題，我們用最白話的方式看 **${problem.title} 第 ${step.stepNumber} 步**：\n\n👉 **白話翻譯**：${step.why}${step.miniTip ? `\n\n💡 **家教小抄**：${step.miniTip}` : ''}\n\n請問這一步中，哪一個數字或符號的來源讓你卡住？你可以直接打給我，我們一起看！`;
      }
    }
    if (concept) {
      return `好喔！把「**${concept.title}**」翻譯成超白話：\n\n💡 ${concept.tutorBank.simplerExplanation}\n\n試著想想看：${concept.tutorBank.socraticQuestions[0]}`;
    }
    return '這章《數與式》其實只圍繞兩個核心：\n1️⃣ **認識數字住在哪一國**（整數、分數、無理數）與「距離」怎麼用絕對值量。\n2️⃣ **用乘法公式與根式化簡工具**，把難算的算式變乾淨！\n\n你可以點左側任一個觀念或題目步驟旁的「問家教」，我就能針對那一步精準翻譯給你聽！';
  }

  if (action === 'next-hint') {
    if (problem) {
      const currentStepIdx = context.stepNumber ? context.stepNumber - 1 : 0;
      const step = problem.steps[currentStepIdx];
      const nextStep = problem.steps[currentStepIdx + 1];
      const keywordHint = problem.keywords[0]
        ? `先抓題目關鍵字「**${problem.keywords[0].text}**」→ ${problem.keywords[0].meaning}`
        : '';

      if (nextStep) {
        return `先別急著看解答！我只給你下一步的方向提示：\n\n1️⃣ ${keywordHint}\n2️⃣ 在看完第 ${step?.stepNumber ?? 1} 步之後，試著想：**「${nextStep.title}」**——${nextStep.why.slice(0, 48)}...\n\n你先自己動筆算算看這一步，算出來的式子可以貼上來讓我幫你對對看！`;
      }
      return `這題已經到最後收尾階段囉！試著自己動筆試試：**${problem.practice.hints[0]}**\n\n需要第二層提示再跟我說，先把你的算式打出來看看吧！`;
    }
    if (concept) {
      return `給你一個思考切入點（不直接破題）：\n\n👉 ${concept.tutorBank.nextStepHint}\n\n試試看回答這個小問題：**${concept.tutorBank.socraticQuestions[0]}**`;
    }
    return '告訴我你正在寫哪一題或卡在哪一個步驟（可直接點題目卡片上的「這步看不懂，問家教」），我就只給你下一步小提示，不爆雷答案！';
  }

  if (action === 'traps') {
    if (problem) {
      return `這題「**${problem.title}**」最常害同學丟分的雷區有：\n\n${problem.pitfalls.map((p, i) => `⚠️ **雷區 ${i + 1}**：${p}`).join('\n')}\n\n你算的時候有特別避開這些地方嗎？`;
    }
    if (concept) {
      return `「**${concept.title}**」的高頻陷阱提醒：\n\n🔴 ${concept.tutorBank.commonTrapSummary}\n\n${concept.commonTraps.map((t) => `• ${t}`).join('\n')}`;
    }
    return '基礎生常見超級地雷：\n1. $\\sqrt{a^2}=|a|$ 不是 $a$（開根號永遠非負）\n2. **負指數是倒數**，不是負數（$2^{-3}=\\frac{1}{8}$）\n3. **算幾不等式** 忘記「一正、二定、三相等」';
  }

  // 2. 抓錯模式（含自由輸入算式診斷）
  const normalizedInput = userInput.trim().toLowerCase().replace(/\s+/g, '');

  if (action === 'find-error' && !normalizedInput) {
    if (problem && problem.commonErrors.length > 0) {
      const sample = problem.commonErrors[0];
      return `好！請直接把你算出來的數字或中間算式貼上來（例如：\`${sample.wrongPattern}\`），我幫你抓哪裡錯！\n\n另外也可以先自我檢查這題最常出現的錯誤寫法：**「${sample.diagnosis}」**`;
    }
    return '沒問題！請把你的算式或算出來的答案打在下面傳給我，我會先找出你對的地方，再指出哪一步可能出了差錯！';
  }

  // 比對當前題目的 commonErrors
  if (problem && normalizedInput) {
    for (const err of problem.commonErrors) {
      const hitPattern = normalizedInput.includes(err.wrongPattern.toLowerCase().replace(/\s+/g, ''));
      const hitKw = err.keywords.some((kw) => normalizedInput.includes(kw.toLowerCase().replace(/\s+/g, '')));
      if (hitPattern || hitKw) {
        return `👍 你有動手算出來很棒！讓我幫你對一下這一步：\n\n🔍 **發現盲點**：${err.diagnosis}\n\n🤔 **想一想**：${err.guidingQuestion}\n\n試著修正這一步再算一次看看，不要急，你離正確答案只差一點點！`;
      }
    }

    // 檢查是否剛好算對類題或主問題
    const isExactPractice = problem.practice.acceptableAnswers.some(
      (a) => a.toLowerCase().replace(/\s+/g, '') === normalizedInput
    );
    if (isExactPractice) {
      return `🎉 太厲害了！你的答案完全正確！\n\n確認一下：你是怎麼想到關鍵一步的？如果換成考試遇到類似題目，記得核心關鍵字是「**${problem.keywords[0]?.text ?? problem.title}**」喔！`;
    }
  }

  // 全域高頻錯因關鍵字規則偵測
  if (normalizedInput.includes('81+25') || normalizedInput.includes('81')) {
    return '👍 看到你有想到要用「平方」來比大小，方向完全正確！\n\n🔍 **但有個小失誤**：$(\\sqrt{9})^2$ 是 $9$ 而不是 $81$，而且 $(a+b)^2 = a^2 + 2ab + b^2$ 中間還有一個 **$+2ab$** 不能漏掉喔！\n\n試著重新展開 $(\\sqrt{9}+\\sqrt{5})^2$ 看看！';
  }
  if (normalizedInput.includes('2x+1') && (normalizedInput.includes('x^3') || normalizedInput.includes('立方'))) {
    return '👍 你有認出要套立方和／立方差公式很棒！\n\n🔍 **公式小提醒**：立方和 $a^3+b^3=(a+b)(a^2-ab+b^2)$，第二個括號中間是 **$-ab$**（係數是 1 而且異號），千萬不要背成完全平方的 $+2ab$ 喔！';
  }
  if (normalizedInput.includes('0是自然數') || (normalizedInput.includes('0') && normalizedInput.includes('自然數'))) {
    return '🔍 很多人這裡會中計！自然數是「數東西的數（$1, 2, 3, \\dots$）」，所以 **0 不是自然數**，但 $0$ 是**整數 $\\mathbb{Z}$** 也是**有理數 $\\mathbb{Q}$**！';
  }
  if (normalizedInput.includes('[-∞') || normalizedInput.includes('∞]')) {
    return '👍 範圍數字找對了！\n\n🔍 **區間括號檢查**：因為 $\\pm\\infty$ 永遠摸不到，所以旁邊**絕對不能用中括號 `[` 或 `]`**，只能用小括號 `(` 或 `)` 喔！';
  }
  if (normalizedInput.includes('0^0') || normalizedInput.includes('0的0次方')) {
    return '🔍 這是 2-1 指數的大地雷！雖然「非零實數的 $0$ 次方都是 $1$」，但 $0^0$ 與 $0^{-n}$ 都是**無意義（不定義）**的，因為牽涉到分母為 $0$！';
  }
  if (
    (normalizedInput.includes('負') && normalizedInput.includes('次方')) ||
    normalizedInput.includes('2^-3=-8') ||
    normalizedInput.includes('=-8') ||
    normalizedInput.includes('=-27')
  ) {
    return '🔍 小心！指數裡的負號**不是負數**，而是「**取倒數（搬到分母）**」！例如 $2^{-3} = +\\frac{1}{2^3} = \\frac{1}{8}$，$9^{-\\frac{3}{2}} = \\frac{1}{27}$ 喔！';
  }
  if (normalizedInput.includes('2.3×10') || normalizedInput.includes('2.3*10')) {
    return '👍 四捨五入的方向對了！\n\n🔍 **有效數字檢查**：題目若要求「三位有效數字」，$2.295$ 進位後要寫成 $2.30 \\times 10^3$，末尾的 `0` 不能省略喔！';
  }
  if (normalizedInput.includes('log0') || normalizedInput.includes('log(-')) {
    return '🔍 踩到真數禁區囉！因為 $10^x$ 永遠大於 $0$，所以 $\\log$ 裡面的真數一定要**嚴格大於 $0$**，$\\log 0$ 與 $\\log(\\text{負數})$ 都是無意義的！';
  }
  if (normalizedInput.includes('80000') && normalizedInput.includes('分貝')) {
    return '🔍 小心！分貝是對數刻度，不能直接拿 $80 \\times 1000$！要先把 $1000 = 10^3$ 乘到「聲壓 $P$」上，再代回 $20\\log(P/20)$，分貝數只會多加 $20\\times 3 = 60$ 喔！';
  }
  if (normalizedInput.includes('ph') && normalizedInput.includes('-1.7')) {
    return '🔍 你已經算出相差 $1.7$ 個數量級了，但方向寫反囉！因為 $\\text{pH} = -\\log[\\text{H}^+]$ 有負號，胃酸（pH 1.2）比食用醋（pH 2.9）**更酸**，氫離子濃度應該是 $10^{+1.7}$ 倍！';
  }
  if (normalizedInput.includes('缺項') || normalizedInput.includes('補0')) {
    return '🔍 多項式除法防雷口訣：從最高次一路倒數到常數項，缺掉哪個次方就一定要補 $0$（例如 $2x^3+x^2-3$ 必須補寫成 $2x^3+x^2+0x-3$）！';
  }
  if (normalizedInput.includes('綜合除法') && (normalizedInput.includes('正負') || normalizedInput.includes('x+1'))) {
    return '🔍 綜合除法右邊放什麼？永遠只記一句話：令除式 $= 0$ 解出 $x$！所以除以 $x+1$ 右邊要放 $-1$，除以 $x-3$ 要放 $+3$！';
  }
  if (normalizedInput.includes('平移') && (normalizedInput.includes('左') || normalizedInput.includes('右'))) {
    return '🔍 函數與直線平移口訣：左加右減（改 $x$）、上加下減（改 $y$）！向右平移 $2$ 單位要把每個 $x$ 替換成 $(x-2)$，向左平移 $2$ 單位才替換成 $(x+2)$ 喔！';
  }
  if (normalizedInput.includes('重根') || normalizedInput.includes('偶次')) {
    return '🔍 高次不等式遇到偶次方 $(x-c)^2$ 時，左右兩側正負號**不會變號**！最後一定要單獨代回 $x=c$：題目含 $\\le$ 或 $\\ge$ 就要把 $x=c$ 補進答案，嚴格 $<$ 或 $>$ 就要把 $x=c$ 排除！';
  }
  if (normalizedInput.includes('鉛垂') || (normalizedInput.includes('斜率') && normalizedInput.includes('0'))) {
    return '🔍 垂直跟水平千萬別搞混：水平線（$y=k$）斜率是 $0$；鉛垂線（$x=k$）分母為 $0$，沒有斜率（不存在）！';
  }
  if (normalizedInput.includes('平行線') && normalizedInput.includes('距離')) {
    return '🔍 套用兩平行線距離 $\\frac{|c_1-c_2|}{\\sqrt{a^2+b^2}}$ 前，必須確認兩條直線的 $x, y$ 係數與等號同側完全一致（例如先把 $6x+8y-6=0$ 除以 $2$ 變成 $3x+4y-3=0$）！';
  }
  if (normalizedInput.includes('過原點') && (normalizedInput.includes('半平面') || normalizedInput.includes('(0,0)'))) {
    return '🔍 界線通過原點 $(0,0)$ 時，代入 $(0,0)$ 一定測不出來，記得改代 $(1, 0)$ 或 $(0, 1)$ 判斷塗哪一邊喔！';
  }
  if (normalizedInput.includes('怎麼') || normalizedInput.includes('為什麼') || normalizedInput.includes('不懂') || normalizedInput.includes('卡住')) {
    if (concept) {
      return `我陪你一起拆解！看這段「${concept.title}」時，先別背公式：\n\n💡 **先懂再算：${concept.metaphor.story}\n\n你可以先試著回答這個小引導問題：${concept.tutorBank.socraticQuestions[0]}**`;
    }
  }

  // 無法精準命中時的防捏造蘇格拉底引導
  const contextLabel = problem ? problem.title : concept ? concept.title : '高中數學互動教材';
  return `收到你在「**${contextLabel}**」的提問／算式：「\`${userInput}\`」！\n\n為確保不直接劇透答案且不亂猜你省略的步驟，請幫我補上**你的前一步算式**（或確認題目的正負／等號條件）！\n\n你可以試著檢查這兩個線索：\n1️⃣ ${concept ? concept.tutorBank.nextStepHint : '確認題目給的正負數條件與符號意義。'}\n2️⃣ ${problem ? `檢查雷區：${problem.pitfalls[0]}` : '檢查去括號與移項時正負號有沒有跟著變！'}\n\n💡 提示：若你在右上角設定中填入 Gemini API Key，我就能直接針對任意手打算式做逐行批改喔！`;
}

export async function callGeminiTutor(params: {
  apiKey: string;
  userMessage: string;
  context: TutorContextPayload;
  history: TutorMessage[];
}): Promise<string> {
  const { apiKey, userMessage, context, history } = params;

  const systemPrompt = `你是專為「數理基礎薄弱的高一學生」設計的蘇格拉底式數學家教，嚴格依據台灣高中數學第 1 章《數與式》（1-1、1-2）、第 2 章《指數與對數》（2-1、2-2）、第 3 章《多項式函數》（3-1、3-2、3-3）與第 4 章《直線方程式》（4-1、4-2）教材。
教學鐵律（必須嚴格遵守）：
1. 繁體中文（台灣習慣用語），語氣溫暖鼓勵、白話易懂，數學式請用標準 LaTeX $...$ 包裹。
2. 【蘇格拉底不爆雷原則】：絕對不要直接給出最終答案！先肯定學生寫對或想對的部分，再針對卡關或算錯的那一步給一個小提示或反問一個小問題，引導學生自己推下一步。
3. 【防捏造與條件約束】：若學生題目缺少正負前提、變數條件或算式不完整，必須明確標示「⚠️ 需確認條件／題意」。
4. 當前學生正在學習的上下文：
- 標題：${context.title}${context.stepNumber ? `（第 ${context.stepNumber} 步：${context.stepTitle ?? ''}）` : ''}
- 教材摘要：${context.summaryText}`;

  const contents = [
    ...history.slice(-6).map((m) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }],
    })),
    {
      role: 'user',
      parts: [{ text: userMessage }],
    },
  ];

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 600,
        },
      }),
    }
  );

  if (!response.ok) {
    throw new Error(`Gemini API 請求失敗（HTTP ${response.status}）`);
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error('Gemini API 未回傳有效內容');
  }
  return text;
}
