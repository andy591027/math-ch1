import type { ProblemItem } from '../../../types/curriculum';

export const CH4_2_PROBLEMS: ProblemItem[] = [
  {
    id: 'p4-2-01',
    section: '4-2',
    tag: '4-2 例題 1 & 習題 9',
    difficulty: 2,
    title: '含未知數 $a$ 的兩直線交點、平行與重合分類討論',
    relatedConceptId: 'c4-2-1',
    statement:
      '試就實數 $a$ 的值，討論兩直線 $L_1: ax + 2y - 1 = 0$ 與 $L_2: x + (a + 1)y - 1 = 0$ 的幾何位置關係（何時交於一點、重合或平行）。',
    keywords: [
      { text: '討論位置關係', meaning: '第一步先解「$x, y$ 係數成比例」（交叉相乘），抓出造成斜率相同的臨界值 $a$！' },
      { text: '代回原式驗算', meaning: '算出來的兩個 $a$ 值一定要塞回 $L_1, L_2$，才能看清楚誰是「重合」、誰是「平行」！' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: '先令 $x, y$ 係數成比例，找出平行或重合的候選 $a$ 值',
        why: '只要 $x, y$ 係數不成比例，兩條直線斜率就不同，保證「恰交於一點」。所以先用交叉相乘找出會讓斜率一樣的 $a$！',
        math: '\\frac{a}{1} = \\frac{2}{a + 1} \\implies a(a + 1) = 2 \\implies a^2 + a - 2 = 0 \\implies (a + 2)(a - 1) = 0 \\implies a = 1 \\text{ 或 } a = -2',
      },
      {
        stepNumber: 2,
        title: '將 $a=1$ 與 $a=-2$ 逐一代回 $L_1, L_2$ 區分重合與平行',
        why: '千萬別偷懶不代回！代回後直接用眼睛看兩條式子是否完全一樣就能分出誰重合、誰平行：',
        math: '\\begin{cases} a = 1 \\implies L_1: x+2y-1=0,\\; L_2: x+2y-1=0 \\text{（完全相同} \\implies \\text{重合）} \\\\ a = -2 \\implies L_1: -2x+2y-1=0,\\; L_2: x-y-1=0 \\text{（}\\frac{-2}{1}=\\frac{2}{-1}\\neq\\frac{-1}{-1}\\implies\\text{平行）} \\end{cases}',
        miniTip: '除了 $a=1$ 和 $a=-2$ 以外（即 $a\\neq 1$ 且 $a\\neq -2$），兩直線斜率不同，皆恰交於一點！',
      },
    ],
    finalAnswer: '$a \\neq 1$ 且 $a \\neq -2$ 時恰交一點；$a = 1$ 時重合；$a = -2$ 時平行',
    pitfalls: [
      '解出 $a=1, -2$ 後沒有代回原式驗算，把平行與重合搞反。',
      '寫錯常數項正負號：看到 $L_1: -2x+2y-1=0$ 跟 $L_2: x-y-1=0$，誤以為常數項都是 $-1$ 就成比例（其實 $-2$ 倍乘過去常數項應該是 $+2 \\neq -1$）。',
    ],
    practice: {
      prompt: '【習題第 9 題檢核】欲使兩直線 $L_1: ax+2y-1=0$ 與 $L_2: x+(a+1)y-1=0$ **互相平行**（無解），則 $a$ 的值為何？',
      placeholder: '輸入整數',
      acceptableAnswers: ['-2'],
      answerDisplay: '$-2$',
      hints: [
        '先解 $\\frac{a}{1} = \\frac{2}{a+1}$，得 $a = 1$ 或 $a = -2$。',
        '分別代回原式檢查：$a = 1$ 時兩條式子變成一模一樣，是「重合」不是平行！',
        '$a = -2$ 時得 $-2x+2y-1=0$ 與 $x-y-1=0$，係數比例為 $-2 = -2 \\neq 1$，確實平行！',
      ],
      fullExplanation: '當 $a=-2$ 時，$\\frac{-2}{1}=\\frac{2}{-1} \\neq \\frac{-1}{-1}$，兩直線平行（無解）。',
    },
    commonErrors: [
      {
        wrongPattern: '1',
        keywords: ['1', 'a=1'],
        diagnosis: '$a = 1$ 代回去看看，兩條直線長得一模一樣，那是「重合」還是「平行」呢？',
        guidingQuestion: '把 $a = 1$ 代入 $L_1$ 和 $L_2$，兩條方程式的常數項都是 $-1$，它們有分開嗎？',
      },
    ],
  },
  {
    id: 'p4-2-02',
    section: '4-2',
    tag: '4-2 例題 2 & 習題 2(1)',
    difficulty: 1,
    title: '點到直線的最短距離公式與計算',
    relatedConceptId: 'c4-2-2',
    statement: '試求下列點到直線的距離：(1) 點 $P(1, 1)$ 到直線 $L_1: 3x - 4y + 11 = 0$　(2) 點 $Q(-1, 2)$ 到直線 $L_2: 5x + 12y - 6 = 0$。',
    keywords: [
      { text: '點到直線的距離', meaning: '套公式 $d = \\frac{|ax_0+by_0+c|}{\\sqrt{a^2+b^2}}$：分子把點代進去加絕對值，分母放直線係數平方和開根號！' },
      { text: '3,4,5 / 5,12,13', meaning: '課本常用畢氏三元數！先確認分母開根號後的整數能輕鬆算出來！' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: '解 (1)：把 $P(1,1)$ 代入 $3x - 4y + 11$，除以 $\\sqrt{3^2+(-4)^2}$',
        why: '距離不能是負的，分子一定要加絕對值；分母是用直線係數 $3$ 和 $-4$ 算斜邊長，跟點 $(1,1)$ 無關！',
        math: 'd(P, L_1) = \\frac{|3(1) - 4(1) + 11|}{\\sqrt{3^2 + (-4)^2}} = \\frac{|3 - 4 + 11|}{\\sqrt{25}} = \\frac{10}{5} = \\therefore 2',
      },
      {
        stepNumber: 2,
        title: '解 (2)：把 $Q(-1,2)$ 代入 $5x + 12y - 6$，除以 $\\sqrt{5^2+12^2}$',
        why: '小心 $5(-1) = -5$ 的負號，以及畢氏數 $\\sqrt{25+144} = \\sqrt{169} = 13$！',
        math: 'd(Q, L_2) = \\frac{|5(-1) + 12(2) - 6|}{\\sqrt{5^2 + 12^2}} = \\frac{|-5 + 24 - 6|}{\\sqrt{169}} = \\frac{13}{13} = \\therefore 1',
      },
    ],
    finalAnswer: '(1) $2$　(2) $1$',
    pitfalls: [
      '把直線常數項 $11$ 也寫進分母根號裡面。',
      '忘記先確認直線寫成「$= 0$」一般式（如果題目寫 $3x - 4y = -11$，必須先移項成 $+11=0$！）。',
    ],
    practice: {
      prompt: '【習題第 2(1) 題】試求點 $(2, 1)$ 到直線 $4x - 3y + 2 = 0$ 的距離：（輸入分數如 `7/5`）',
      placeholder: '輸入分數或小數，例如 7/5',
      acceptableAnswers: ['7/5', '1.4'],
      answerDisplay: '$\\frac{7}{5}$',
      hints: [
        '分子把 $(2, 1)$ 代入 $4x - 3y + 2$：$|4(2) - 3(1) + 2| = |8 - 3 + 2| = 7$。',
        '分母放直線係數平方和開根號：$\\sqrt{4^2 + (-3)^2} = \\sqrt{16 + 9} = 5$。',
        '距離為 $\\frac{7}{5}$。',
      ],
      fullExplanation: '$d = \\frac{|4(2)-3(1)+2|}{\\sqrt{4^2+(-3)^2}} = \\frac{7}{5}$。',
    },
    commonErrors: [
      {
        wrongPattern: '7/25',
        keywords: ['7/25', '25'],
        diagnosis: '分母忘記開根號囉！公式是 $\\sqrt{a^2+b^2}$ 不是 $a^2+b^2$ 喔！',
        guidingQuestion: '算出 $4^2 + (-3)^2 = 25$ 之後，開根號 $\\sqrt{25}$ 是多少？',
      },
    ],
  },
  {
    id: 'p4-2-03',
    section: '4-2',
    tag: '4-2 p.183 隨堂 & 習題 2(2)、6',
    difficulty: 2,
    title: '兩平行線距離（先統一係數鐵律）與夾層區域',
    relatedConceptId: 'c4-2-2',
    statement:
      '(1) 求兩平行線 $L_1: 2x - y - 2 = 0$ 與 $L_2: 2x - y + 3 = 0$ 之間的距離。\n(2) 若兩平行線 $2x - y = 1$ 與 $2x - y = a$（後者過點 $(3, 0)$），試求 $a$ 值及夾在兩實線間的聯立不等式表示法。',
    keywords: [
      { text: '兩平行線距離', meaning: '先確認兩條線的 $x, y$ 係數「完全一模一樣」，再算 $\\frac{|c_1-c_2|}{\\sqrt{a^2+b^2}}$！' },
      { text: '介於兩平行線間', meaning: '取兩線中間的一點（或找常數夾界）可得 $1 \\le 2x - y \\le a$！' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: '解 (1)：檢查係數已相同，直接帶公式並有理化',
        why: '兩式前面都是 $2x - y$，直接拿常數項 $-2$ 與 $+3$ 相減取絕對值，除以 $\\sqrt{2^2+(-1)^2} = \\sqrt{5}$！',
        math: 'd(L_1, L_2) = \\frac{|-2 - 3|}{\\sqrt{2^2 + (-1)^2}} = \\frac{5}{\\sqrt{5}} = \\therefore \\sqrt{5}',
      },
      {
        stepNumber: 2,
        title: '解 (2)：代入過點 $(3,0)$ 求 $a$，再用聯立夾擠出平行帶狀區',
        why: '把 $(3,0)$ 代進 $2x-y=a$ 得 $a=6$；在夾層裡挑一個好算的點（如 $(2,0)$）代進 $2x-y$ 得 $4$（介於 $1$ 和 $6$ 中間），含實線邊界就是 $1 \\le 2x - y \\le 6$！',
        math: '2(3) - 0 = a \\implies a = 6 \\implies \\begin{cases} 2x - y \\ge 1 \\\\ 2x - y \\le 6 \\end{cases}',
      },
    ],
    finalAnswer: '(1) $\\sqrt{5}$　(2) $a = 6$；聯立不等式為 $1 \\le 2x - y \\le 6$',
    pitfalls: [
      '若遇到兩條平行線係數差兩倍（如 $3x+4y+2=0$ 與 $6x+8y-6=0$），直接拿 $|2-(-6)|$ 會算錯一倍！',
      '相減常數項時符號算錯：$-2 - 3 = -5$，絕對值是 $5$ 不是 $1$。',
    ],
    practice: {
      prompt: '【防雷實戰題】試求兩平行線 $3x + 4y + 2 = 0$ 與 $6x + 8y - 6 = 0$ 之間的距離：（注意係數不同要先統一！）',
      placeholder: '輸入整數或分數',
      acceptableAnswers: ['1'],
      answerDisplay: '$1$（將第二式同除以 $2$ 得 $3x + 4y - 3 = 0$ 後，距離 $= \\frac{|2 - (-3)|}{5} = 1$）',
      hints: [
        '千萬別直接拿 $2$ 和 $-6$ 相減！第二條的係數是第一條的 $2$ 倍！',
        '先把第二條整條除以 $2$，變成 $3x + 4y - 3 = 0$，現在兩條式子都是 $3x + 4y$ 開頭了！',
        '套用公式：$\\frac{|2 - (-3)|}{\\sqrt{3^2 + 4^2}} = \\frac{5}{5} = 1$。',
      ],
      fullExplanation: '先將 $6x+8y-6=0$ 同除以 $2$ 化為 $3x+4y-3=0$，再算 $\\frac{|2-(-3)|}{\\sqrt{3^2+4^2}} = \\frac{5}{5} = 1$。',
    },
    commonErrors: [
      {
        wrongPattern: '8/5',
        keywords: ['8/5', '4/5', '8/10'],
        diagnosis: '中計囉！你沒有先把兩條平行線的 $x, y$ 係數調成一模一樣就直接拿常數相減了！',
        guidingQuestion: '第一條是 $3x+4y$、第二條是 $6x+8y$，先把第二條整條除以 $2$ 後，常數項 $-6$ 會變成多少？',
      },
    ],
  },
  {
    id: 'p4-2-04',
    section: '4-2',
    tag: '4-2 例題 4 & 習題 7',
    difficulty: 2,
    title: '聯立二元一次不等式區域與參數點範圍',
    relatedConceptId: 'c4-2-3',
    statement:
      '(1) 說明如何畫出聯立不等式 $\\begin{cases} x - 2y + 2 \\le 0 \\\\ x + y - 1 > 0 \\end{cases}$ 的圖形。\n(2) 若點 $P(2k + 3, k)$ 落在聯立不等式 $\\begin{cases} x + y + 3 \\le 0 \\\\ 2x - y + 6 \\ge 0 \\end{cases}$ 圖形內，試求 $k$ 之範圍。',
    keywords: [
      { text: '聯立不等式畫圖', meaning: '每條分別按「實虛線 → 代 $(0,0)$ 測試」塗出半平面，最後取兩塊顏色的共同重疊交集！' },
      { text: '點 P(2k+3, k) 在圖形內', meaning: '點在區域內就是「把點的 $x, y$ 坐標同時塞進兩條不等式都要成立」，然後找交集！' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: '解 (1)：逐條畫線並代入原點 $(0, 0)$ 判斷方向',
        why: '第一式有等號畫實線、第二式沒等號畫虛線；因為兩條線都沒過原點，全代 $(0,0)$ 最省事！',
        math: '\\begin{cases} x - 2y + 2 \\le 0 \\text{（實線，代 }(0,0)\\text{ 得 }2\\le 0\\text{ 錯} \\implies \\text{不含原點側）} \\\\ x + y - 1 > 0 \\text{（虛線，代 }(0,0)\\text{ 得 }-1>0\\text{ 錯} \\implies \\text{不含原點側）} \\end{cases}',
      },
      {
        stepNumber: 2,
        title: '解 (2)：把 $x = 2k+3, y = k$ 分別代入兩式解交集',
        why: '兩條不等式必須「同時滿足」，所以分別解出 $k$ 的範圍後取共同交集（夾在中間）。',
        math: '\\begin{cases} (2k+3) + k + 3 \\le 0 \\implies 3k \\le -6 \\implies k \\le -2 \\\\ 2(2k+3) - k + 6 \\ge 0 \\implies 3k + 12 \\ge 0 \\implies k \\ge -4 \\end{cases} \\implies \\therefore -4 \\le k \\le -2',
      },
    ],
    finalAnswer: '(1) 取不含原點之兩半平面重疊區域（含 $L_1$ 實線、不含 $L_2$ 虛線）　(2) $-4 \\le k \\le -2$',
    pitfalls: [
      '第 (1) 題把含等號的實線與不含等號的虛線畫反。',
      '第 (2) 題解出 $k \\le -2$ 與 $k \\ge -4$ 後取成聯集而不是交集。',
    ],
    practice: {
      prompt: '【習題第 7 題檢核】若點 $P(2k+3, k)$ 在聯立不等式 $\\{ x+y+3\\le 0,\\; 2x-y+6\\ge 0 \\}$ 圖形內，則 $k$ 的「最小值」是多少？',
      placeholder: '輸入整數',
      acceptableAnswers: ['-4'],
      answerDisplay: '$-4$（範圍為 $-4 \\le k \\le -2$）',
      hints: [
        '將 $x = 2k+3, y = k$ 代入第二式 $2x - y + 6 \\ge 0$。',
        '展開得 $4k + 6 - k + 6 \\ge 0 \\implies 3k + 12 \\ge 0$。',
        '解得 $k \\ge -4$（搭配第一式 $k \\le -2$），最小值為 $-4$。',
      ],
      fullExplanation: '解得 $-4 \\le k \\le -2$，故最小可能值為 $-4$。',
    },
    commonErrors: [
      {
        wrongPattern: '-2',
        keywords: ['-2'],
        diagnosis: '$-2$ 是這段範圍的最大值，不是最小值喔！',
        guidingQuestion: '範圍 $-4 \\le k \\le -2$ 裡，$-4$ 跟 $-2$ 哪一個比較小？',
      },
    ],
  },
  {
    id: 'p4-2-05',
    section: '4-2',
    tag: '4-2 例題 5 & p.188 隨堂',
    difficulty: 2,
    title: '兩點在直線同側與異側的斜率／截距範圍',
    relatedConceptId: 'c4-2-3',
    statement:
      '(1) 設直線 $L$ 的斜率為 $m$、$y$ 截距為 $2$。若兩點 $A(2, 1)$、$B(-1, 0)$ 在 $L$ 的異側，試求 $m$ 的範圍。\n(2) 若 $A(1, 1)$、$B(-1, 1)$ 在直線 $y = mx$ 的同側，試求 $m$ 的範圍。',
    keywords: [
      { text: '同側／異側', meaning: '把直線全部移到同側寫成 $f(x,y) = ax+by+c$；兩點代入乘積「同側 $> 0$、異側 $< 0$」！' },
      { text: '斜率 m，y 截距 2', meaning: '用斜截式立刻寫出 $y = mx + 2$，移項成 $mx - y + 2 = 0$！' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: '解 (1)：移項成 $mx - y + 2 = 0$，異側令乘積 $< 0$',
        why: '把 $A(2,1)$ 和 $B(-1,0)$ 塞進 $mx - y + 2$ 相乘小於 $0$。**超大陷阱**：括號 $(-m+2)$ 係數是負的！同乘 $-1$ 轉正時不等號一定要反轉成 $>$！',
        math: '(2m - 1 + 2)(-m - 0 + 2) < 0 \\implies (2m + 1)(-m + 2) < 0 \\xrightarrow{\\times (-1)} (2m + 1)(m - 2) > 0 \\implies m < -\\frac{1}{2} \\text{ 或 } m > 2',
      },
      {
        stepNumber: 2,
        title: '解 (2)：移項成 $mx - y = 0$，同側令乘積 $> 0$',
        why: '一樣先把 $(-m-1)$ 抽出負號乘 $-1$，把 $>$ 反轉成 $<$，就不會寫錯正負區間！',
        math: '(m - 1)(-m - 1) > 0 \\xrightarrow{\\times (-1)} (m - 1)(m + 1) < 0 \\implies \\therefore -1 < m < 1',
      },
    ],
    finalAnswer: '(1) $m > 2$ 或 $m < -\\frac{1}{2}$　(2) $-1 < m < 1$',
    pitfalls: [
      '看到 $(2m+1)(-m+2) < 0$ 直接取兩根之間 $-\\frac{1}{2} < m < 2$，完全忘記 $-m$ 係數是負的要變號轉向！',
      '忘記把 $y = mx$ 移項成 $mx - y$，直接把 $y$ 丟掉只代 $x$。',
    ],
    practice: {
      prompt: '【第 188 頁隨堂練習檢核】已知 $A(1, 1)$、$B(-1, 1)$ 兩點在直線 $y = mx$ 的同側，滿足此條件的唯一「整數」 $m$ 是多少？',
      placeholder: '輸入整數',
      acceptableAnswers: ['0'],
      answerDisplay: '$0$（範圍為 $-1 < m < 1$，此時直線為水平線 $y=0$）',
      hints: [
        '移項成 $mx - y = 0$，同側代入乘積大於 $0$：$(m - 1)(-m - 1) > 0$。',
        '兩邊同乘 $-1$ 不等號轉向：$(m - 1)(m + 1) < 0 \\implies -1 < m < 1$。',
        '介於 $-1$ 與 $1$ 之間的唯一整數就是 $0$！',
      ],
      fullExplanation: '解出 $-1 < m < 1$，其中唯一的整數為 $0$（$y=0$ 即 $x$ 軸，兩點皆在第一、二象限上方同側）。',
    },
    commonErrors: [
      {
        wrongPattern: '2',
        keywords: ['2', 'm>1', 'm<-1'],
        diagnosis: '範圍寫到外側去囉！是不是把 $(m-1)(-m-1) > 0$ 乘 $-1$ 時忘記把 $>$ 轉向成 $<$ 了？',
        guidingQuestion: '若把 $m = 0$ 代入 $y = mx$ 得 $x$ 軸 $y=0$，點 $(1,1)$ 與 $(-1,1)$ 在 $x$ 軸的同側還是異側？',
      },
    ],
  },
  {
    id: 'p4-2-06',
    section: '4-2',
    tag: '4-2 習題 8',
    difficulty: 2,
    title: '聯立不等式區域內的整數格子點計數',
    relatedConceptId: 'c4-2-3',
    statement:
      '試求在二元一次聯立不等式 $\\begin{cases} x \\ge 0 \\\\ y \\ge 0 \\\\ 3x + 2y \\le 6 \\end{cases}$ 的圖形之中，有多少個 $x, y$ 坐標皆為整數的點（格子點）？',
    keywords: [
      { text: '格子點', meaning: '就是區域內「$x$ 和 $y$ 都是整數」的點！不要用猜的，固定 $x = 0, 1, 2, \\dots$ 一排排慢慢數最穩！' },
      { text: '邊界含等號 ≤', meaning: '因為有 $\\ge 0$ 與 $\\le 6$，所以三角形邊界上的點（包含原點 $(0,0)$、$(2,0)$、$(0,3)$）通通都要算進去！' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: '先找出 $x$ 的最大整數範圍（令 $y=0$ 看最右端點）',
        why: '因為 $y \\ge 0$，把最小的 $y=0$ 代入 $3x + 2y \\le 6$ 得 $3x \\le 6 \\implies x \\le 2$。所以整數 $x$ 只有 $0, 1, 2$ 這三條鉛直線可以掃！',
        math: '0 \\le x \\le 2 \\implies x \\in \\{0, 1, 2\\} \\quad\\text{（頂點為 }(0,0), (2,0), (0,3)\\text{）}',
      },
      {
        stepNumber: 2,
        title: '逐一固定 $x$，算出對應合法整數 $y$ 的個數並加總',
        why: '這步絕對不能用四捨五入估計，每條直行用 $0 \\le y \\le \\frac{6-3x}{2}$ 精確數出幾個整數：',
        math: '\\begin{aligned} x=0 &:\\; 0 \\le y \\le 3 \\implies y \\in \\{0, 1, 2, 3\\} \\quad (4\\text{ 個}) \\\\ x=1 &:\\; 0 \\le y \\le 1.5 \\implies y \\in \\{0, 1\\} \\quad (2\\text{ 個}) \\\\ x=2 &:\\; 0 \\le y \\le 0 \\implies y \\in \\{0\\} \\quad (1\\text{ 個}) \\end{aligned}',
        miniTip: '總共 $4 + 2 + 1 = 7$ 個！切記在 $x=1$ 時 $y$ 最大只能到 $1.5$，所以整數只到 $1$（含 $0$ 共 $2$ 個）。',
      },
    ],
    finalAnswer: '共 $7$ 個格子點',
    pitfalls: [
      '忘記數到邊界點，尤其是 $y=0$ 那一排的 $(0,0), (1,0), (2,0)$。',
      '數 $x=0$ 時以為 $0$ 到 $3$ 只有 $3-0=3$ 個整數（其實頭尾都算有 $3 - 0 + 1 = 4$ 個！）。',
    ],
    practice: {
      prompt: '【類題練習】求聯立不等式 $\\begin{cases} x \\ge 0 \\\\ y \\ge 0 \\\\ x + y \\le 2 \\end{cases}$ 圖形之中共有多少個整數格子點？',
      placeholder: '輸入正整數',
      acceptableAnswers: ['6'],
      answerDisplay: '$6$ 個',
      hints: [
        '$x$ 只能取整數 $0, 1, 2$。',
        '$x=0$ 時 $y=0,1,2$（$3$ 個）；$x=1$ 時 $y=0,1$（$2$ 個）；$x=2$ 時 $y=0$（$1$ 個）。',
        '加總起來：$3 + 2 + 1 = 6$ 個！',
      ],
      fullExplanation: '$x=0$ 有 $3$ 個、$x=1$ 有 $2$ 個、$x=2$ 有 $1$ 個，共 $3+2+1=6$ 個格子點。',
    },
    commonErrors: [
      {
        wrongPattern: '3',
        keywords: ['3', '忘記0', '不含邊界'],
        diagnosis: '少數了很多點喔！你是不是忘記「含等號」時連坐標軸 $x=0$ 與 $y=0$ 上的點都要算進去？',
        guidingQuestion: '題目給的是 $x \\ge 0$、$y \\ge 0$ 與 $x + y \\le 2$，請問 $(0, 0), (1, 0), (2, 0)$ 這幾個點有沒有算在裡面？',
      },
    ],
  },
];
