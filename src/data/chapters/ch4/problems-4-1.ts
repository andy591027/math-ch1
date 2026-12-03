import type { ProblemItem } from '../../../types/curriculum';

export const CH4_1_PROBLEMS: ProblemItem[] = [
  {
    id: 'p4-1-01',
    section: '4-1',
    tag: '4-1 例題 1 & 習題 2',
    difficulty: 1,
    title: '兩點斜率、三點共線與垂直參數 $k$',
    relatedConceptId: 'c4-1-1',
    statement:
      '已知坐標平面上三點 $A(1, 2)$、$B(3, 6)$、$C(4, k)$（$k$ 為實數）：\n(1) 若 $A, B, C$ 三點共線，試求 $k$ 的值。\n(2) 若直線 $AB$ 垂直直線 $AC$，試求 $k$ 的值。',
    keywords: [
      { text: '三點共線', meaning: '在同一條直線上任意挑兩段算出來的斜率都必須一樣：$m_{AB} = m_{AC}$！' },
      { text: 'AB ⊥ AC', meaning: '兩垂直直線的斜率乘積等於 $-1$：$m_{AB} \\cdot m_{AC} = -1$。' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: '先分別算出 $m_{AB}$ 與含 $k$ 的 $m_{AC}$',
        why: '牢記「$y$ 差放分子、$x$ 差放分母」，先把 $AB$ 與 $AC$ 兩段斜率寫出來再列等式。',
        math: 'm_{AB} = \\frac{6 - 2}{3 - 1} = \\frac{4}{2} = 2 \\qquad m_{AC} = \\frac{k - 2}{4 - 1} = \\frac{k - 2}{3}',
      },
      {
        stepNumber: 2,
        title: '解 (1)：共線令兩斜率相等',
        why: '只要 $A, B, C$ 在同一條馬路上，坡度一定一模一樣，所以直接寫 $m_{AB} = m_{AC}$。',
        math: '2 = \\frac{k - 2}{3} \\implies k - 2 = 6 \\implies \\therefore k = 8',
      },
      {
        stepNumber: 3,
        title: '解 (2)：垂直令兩斜率相乘為 $-1$',
        why: '斜率 $2$ 的垂直線斜率就是「倒數再變號」等於 $-\\frac{1}{2}$！列乘積等於 $-1$ 解方程式最穩。',
        math: '2 \\cdot \\frac{k - 2}{3} = -1 \\implies 2k - 4 = -3 \\implies 2k = 1 \\implies \\therefore k = \\frac{1}{2}',
      },
    ],
    finalAnswer: '(1) $k = 8$　(2) $k = \\frac{1}{2}$',
    pitfalls: [
      '算斜率時不小心把 $\\frac{y_2-y_1}{x_2-x_1}$ 寫反成 $\\frac{x_2-x_1}{y_2-y_1}$。',
      '垂直題目錯寫成 $m_{AB} \\cdot m_{AC} = +1$ 而不是 $-1$。',
    ],
    practice: {
      prompt: '【習題第 2(2) 題檢核】若 $A(1, 2), B(3, 6), C(4, k)$ 滿足 $AB \\perp AC$，則 $k$ 之值為何？（輸入分數如 `1/2`）',
      placeholder: '輸入分數或小數，例如 1/2',
      acceptableAnswers: ['1/2', '0.5'],
      answerDisplay: '$\\frac{1}{2}$',
      hints: [
        '$m_{AB} = \\frac{6-2}{3-1} = 2$，$m_{AC} = \\frac{k-2}{4-1} = \\frac{k-2}{3}$。',
        '垂直時兩斜率乘積為 $-1$：$2 \\times \\frac{k-2}{3} = -1$。',
        '同乘 $3$ 得 $2k - 4 = -3 \\implies 2k = 1 \\implies k = \\frac{1}{2}$。',
      ],
      fullExplanation: '$m_{AB}=2$，$m_{AC}=\\frac{k-2}{3}$，由 $2 \\cdot \\frac{k-2}{3} = -1$ 解得 $k = \\frac{1}{2}$。',
    },
    commonErrors: [
      {
        wrongPattern: '7/2',
        keywords: ['7/2', '+1'],
        diagnosis: '垂直斜率乘積忘記負號囉！你是不是列成 $m_{AB} \\cdot m_{AC} = +1$ 了？',
        guidingQuestion: '垂直兩線一定「一正一負」，所以兩條斜率相乘應該等於 $+1$ 還是 $-1$？',
      },
    ],
  },
  {
    id: 'p4-1-02',
    section: '4-1',
    tag: '4-1 例題 2、3 & 習題 3',
    difficulty: 1,
    title: '點斜式、兩點式、截距式與一般式抓斜率截距',
    relatedConceptId: 'c4-1-2',
    statement:
      '試求滿足下列條件的直線方程式：(1) 通過 $(4, -3)$ 與 $(2, 1)$ 兩點　(2) $x$ 截距為 $2$，$y$ 截距為 $-3$。',
    keywords: [
      { text: '過兩點求直線', meaning: '先用兩點算斜率 $m$，再挑其中比較好算的一點代進點斜式 $y - y_0 = m(x - x_0)$！' },
      { text: 'x 截距 2，y 截距 -3', meaning: '代表直線過 $(2, 0)$ 與 $(0, -3)$，兩截距都不為 $0$ 可直接套截距式 $\\frac{x}{a}+\\frac{y}{b}=1$！' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: '解 (1)：先求斜率 $m$，再代入點斜式',
        why: '不要死背兩點式長公式！先算出斜率 $m = -2$，再選 $(2, 1)$ 代點斜式整理就零失誤。',
        math: 'm = \\frac{1 - (-3)}{2 - 4} = \\frac{4}{-2} = -2 \\implies y - 1 = -2(x - 2) \\implies 2x + y - 5 = 0',
      },
      {
        stepNumber: 2,
        title: '解 (2)：直接代入截距式 $\\frac{x}{a} + \\frac{y}{b} = 1$ 並通分消分母',
        why: '把 $a = 2$、$b = -3$ 放進分母，兩邊同乘 $6$ 消去分數就整理成漂亮的一般式！',
        math: '\\frac{x}{2} + \\frac{y}{-3} = 1 \\xrightarrow{\\times 6} 3x - 2y = 6 \\;(\\text{或 } 3x - 2y - 6 = 0)',
        miniTip: '檢查驗證：代 $(2,0)$ 得 $6-0-6=0$、代 $(0,-3)$ 得 $0+6-6=0$，完全吻合！',
      },
    ],
    finalAnswer: '(1) $2x + y - 5 = 0$　(2) $3x - 2y - 6 = 0$',
    pitfalls: [
      '把 $y$ 截距 $-3$ 誤當距離寫成 $+3$。',
      '兩點算斜率時分母寫成 $4-2$、分子卻寫成 $1-(-3)$（順序不一致導致正負相反！）。',
    ],
    practice: {
      prompt: '【習題第 3 題】將直線 $2x + 3y - 5 = 0$ 化為斜截式，請問這條直線的「斜率」是多少？（輸入分數如 `-2/3`）',
      placeholder: '輸入分數，例如 -2/3',
      acceptableAnswers: ['-2/3'],
      answerDisplay: '$-\\frac{2}{3}$（斜截式為 $y = -\\frac{2}{3}x + \\frac{5}{3}$）',
      hints: [
        '把 $y$ 留在左邊、其他移到右邊：$3y = -2x + 5$。',
        '兩邊同除以 $3$：$y = -\\frac{2}{3}x + \\frac{5}{3}$。',
        '$x$ 前面的係數 $-\\frac{2}{3}$ 就是斜率！',
      ],
      fullExplanation: '$2x+3y-5=0 \\implies y = -\\frac{2}{3}x + \\frac{5}{3}$，故斜率為 $-\\frac{2}{3}$（$x$ 截距 $\\frac{5}{2}$，$y$ 截距 $\\frac{5}{3}$）。',
    },
    commonErrors: [
      {
        wrongPattern: '2/3',
        keywords: ['2/3'],
        diagnosis: '忘記加負號囉！移項把 $2x$ 搬到等號右邊會變什麼符號？',
        guidingQuestion: '從 $2x + 3y - 5 = 0$ 把 $2x$ 移到右邊變成 $3y = -2x + 5$，除完 $3$ 之後 $x$ 係數是正還是負？',
      },
    ],
  },
  {
    id: 'p4-1-03',
    section: '4-1',
    tag: '4-1 例題 6、7 & p.174 隨堂',
    difficulty: 2,
    title: '平行線、垂直線、垂足坐標與對稱點',
    relatedConceptId: 'c4-1-3',
    statement:
      '已知一點 $A(0, -1)$ 與直線 $L: x + y - 1 = 0$：\n(1) 試求點 $A$ 到直線 $L$ 的垂足坐標 $H$。\n(2) 試求一點 $B$ 使得直線 $L$ 為線段 $AB$ 的中垂線（即 $A$ 對 $L$ 的對稱點）。',
    keywords: [
      { text: '垂足坐標 H', meaning: '就是「原直線 $L$」與「過 $A$ 且垂直 $L$ 的垂線」的唯一交點！先寫垂線方程式再解聯立！' },
      { text: '中垂線對稱點', meaning: '垂足 $H$ 剛好就是 $A$ 跟對稱點 $B$ 的正中間中點：$H = \\frac{A + B}{2}$！' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: '解 (1)：先求出垂直直線 $AH$，再與 $L$ 解聯立求垂足 $H$',
        why: '直線 $L: x+y-1=0$ 的斜率是 $-1$，垂直線「倒數再變號」斜率變 $+1$；過 $A(0,-1)$ 代點斜式得 $x-y-1=0$，跟 $L$ 相加消掉 $y$！',
        math: '\\begin{cases} x - y - 1 = 0 \\\\ x + y - 1 = 0 \\end{cases} \\xrightarrow{\\text{兩式相加}} 2x - 2 = 0 \\implies x = 1,\\; y = 0 \\implies H(1, 0)',
      },
      {
        stepNumber: 2,
        title: '解 (2)：利用「$H(1,0)$ 是 $AB$ 中點」反推對稱點 $B$',
        why: '設 $B(a,b)$，把 $A(0,-1)$ 與 $B(a,b)$ 平均等於垂足 $H(1,0)$（口訣：對稱點 $= 2H - A$）！',
        math: '\\frac{0 + a}{2} = 1 \\implies a = 2 \\quad\\text{；}\\quad \\frac{-1 + b}{2} = 0 \\implies b = 1 \\implies \\therefore B(2, 1)',
      },
    ],
    finalAnswer: '(1) 垂足 $H(1, 0)$　(2) 對稱點 $B(2, 1)$',
    pitfalls: [
      '求出垂線 $AH$ 的斜率時漏掉變號，寫成平行線 $x+y+1=0$。',
      '知道中點 $H(1,0)$ 與 $A(0,-1)$ 後，忘記中點公式要除以 $2$，直接拿 $H - A$ 而沒乘 $2$！',
    ],
    practice: {
      prompt: '【習題第 4(4) 題】試求通過點 $(1, -1)$ 且與直線 $2x + 3y + 4 = 0$ 垂直的直線方程式，寫成 $3x - 2y + k = 0$ 時，$k$ 等於多少？',
      placeholder: '輸入整數',
      acceptableAnswers: ['-5'],
      answerDisplay: '$-5$（直線為 $3x - 2y - 5 = 0$）',
      hints: [
        '直線 $2x + 3y + 4 = 0$ 斜率 $-\\frac{2}{3}$，垂直線斜率為 $\\frac{3}{2}$（或直接交換係數改號設 $3x - 2y + k = 0$）。',
        '把經過的點 $(1, -1)$ 代入 $3x - 2y + k = 0$。',
        '$3(1) - 2(-1) + k = 0 \\implies 3 + 2 + k = 0 \\implies k = -5$。',
      ],
      fullExplanation: '設垂直線為 $3x - 2y + k = 0$，代入 $(1,-1)$ 得 $3 + 2 + k = 0 \\implies k = -5$。',
    },
    commonErrors: [
      {
        wrongPattern: '-1',
        keywords: ['-1', '3-2'],
        diagnosis: '把 $(1, -1)$ 代進 $-2y$ 時正負號出錯囉！',
        guidingQuestion: '當 $y = -1$ 時，$-2 \\times (-1)$ 應該等於 $+2$ 還是 $-2$？',
      },
    ],
  },
  {
    id: 'p4-1-04',
    section: '4-1',
    tag: '4-1 習題 7',
    difficulty: 3,
    title: '動直線 $y = mx$ 與線段相交／不相交的斜率範圍',
    relatedConceptId: 'c4-1-1',
    statement:
      '直線 $L: y = mx$ 通過原點 $O(0, 0)$，若直線 $L$ 與線段 $\\overline{AB}$（端點 $A(1, 3)$、$B(2, 1)$）**不相交**，試求 $m$ 的範圍。',
    keywords: [
      { text: 'y = mx 通過原點', meaning: '這條線就像固定釘在原點 $O(0,0)$ 上轉動的雷達掃描棒，斜率 $m$ 控制它的旋轉角度！' },
      { text: '與線段 AB 不相交', meaning: '先算出掃到兩個端點 $A, B$ 的邊界斜率 $m_{OA}, m_{OB}$，中間是「相交」，兩側外面才是「不相交」！' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: '分別算出過原點 $O$ 到兩端點 $A, B$ 的斜率',
        why: '線段 $AB$ 夾在射線 $OA$ 與射線 $OB$ 之間，所以先求出這兩條邊界的斜率數值！',
        math: 'm_{OA} = \\frac{3 - 0}{1 - 0} = 3 \\qquad m_{OB} = \\frac{1 - 0}{2 - 0} = \\frac{1}{2}',
      },
      {
        stepNumber: 2,
        title: '先抓「相交範圍」，再取補集寫出「不相交範圍」',
        why: '因為 $A, B$ 都在第一象限（沒有跨過鉛垂線 $y$ 軸），只要斜率介在 $\\frac{1}{2} \\le m \\le 3$ 之間就會掃到線段 $AB$！題目問「不相交」，就代表要嚴格大於 $3$ 或嚴格小於 $\\frac{1}{2}$（注意端點本身也算相交，所以不能加等號！）。',
        math: '\\text{相交：}\\frac{1}{2} \\le m \\le 3 \\implies \\text{不相交：} m < \\frac{1}{2} \\text{ 或 } m > 3',
        miniTip: '一定要確認線段 $AB$ 沒有跨過 $y$ 軸！若跨過 $y$ 軸（鉛垂線斜率無窮大跳變），相交範圍會往外側跑！',
      },
    ],
    finalAnswer: '$m > 3$ 或 $m < \\frac{1}{2}$',
    pitfalls: [
      '把「相交」的 $\\frac{1}{2} \\le m \\le 3$ 直接當成答案，沒看清楚題目問的是「不相交」。',
      '不相交範圍多寫了等號（$m = 3$ 時直線正好碰到端點 $A$，算有相交喔！）。',
    ],
    practice: {
      prompt: '【類題練習】承原題思維，若直線 $y = mx$ 與端點在 $P(2, 6)$、$Q(4, 2)$ 的線段 $\\overline{PQ}$ **相交**，則斜率 $m$ 的最大值為何？',
      placeholder: '輸入整數',
      acceptableAnswers: ['3'],
      answerDisplay: '$3$（相交範圍為 $\\frac{1}{2} \\le m \\le 3$）',
      hints: [
        '分別算原點 $O(0,0)$ 到 $P(2,6)$ 與 $Q(4,2)$ 的斜率。',
        '$m_{OP} = \\frac{6}{2} = 3$，$m_{OQ} = \\frac{2}{4} = \\frac{1}{2}$。',
        '相交範圍為 $\\frac{1}{2} \\le m \\le 3$，最大值即為 $3$！',
      ],
      fullExplanation: '$m_{OP}=3$、$m_{OQ}=\\frac{1}{2}$，兩端點皆在第一象限，故相交範圍 $\\frac{1}{2} \\le m \\le 3$，最大斜率 $3$。',
    },
    commonErrors: [
      {
        wrongPattern: '1/3',
        keywords: ['1/3', '2/6'],
        diagnosis: '算斜率時是不是不小心把 $x$ 放分子、$y$ 放分母了？',
        guidingQuestion: '點 $P(2, 6)$ 到原點 $(0, 0)$ 的斜率應該是 $\\frac{6}{2}$ 還是 $\\frac{2}{6}$？',
      },
    ],
  },
  {
    id: 'p4-1-05',
    section: '4-1',
    tag: '4-1 習題 9',
    difficulty: 3,
    title: '正方形四邊垂直斜率與逆時針旋轉頂點',
    relatedConceptId: 'c4-1-3',
    statement:
      '坐標平面第一象限上有正方形 $ABCD$（頂點逆時針排列），其中 $A$ 為原點 $(0, 0)$，點 $B$ 坐標為 $(4, 3)$，試求：(1) 直線 $BC$ 的方程式　(2) 直線 $CD$ 的方程式。',
    keywords: [
      { text: '正方形 ABCD', meaning: '相鄰兩邊一定互相垂直（$BC \\perp AB$），對邊一定互相平行（$CD \\parallel AB$）！' },
      { text: 'B(4, 3) 逆時針轉 90°', meaning: '邊長都是 $5$，從原點向右 $4$、向上 $3$ 逆時針轉 $90^\\circ$ 會變「向左 $3$、向上 $4$」即 $D(-3, 4)$！' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: '解 (1)：利用 $BC \\perp AB$ 求直線 $BC$ 斜率與方程式',
        why: '先算出 $AB$ 斜率是 $\\frac{3}{4}$，因為正方形鄰邊垂直，所以 $BC$ 斜率就是「倒數再變號」的 $-\\frac{4}{3}$，再過 $B(4,3)$ 代點斜式！',
        math: 'm_{AB} = \\frac{3}{4} \\implies m_{BC} = -\\frac{4}{3} \\implies y - 3 = -\\frac{4}{3}(x - 4) \\implies 4x + 3y - 25 = 0',
      },
      {
        stepNumber: 2,
        title: '解 (2)：找出頂點 $D(-3, 4)$，再過 $D$ 作 $AB$ 平行線得 $CD$',
        why: '因為 $AD \\perp AB$ 且長度一樣 $AD = AB = 5$（全等直角三角形往左上方翻 $90^\\circ$），所以 $D = (-3, 4)$！又 $CD \\parallel AB$ 斜率是 $\\frac{3}{4}$，代點斜式即可！',
        math: 'D(-3, 4),\\; m_{CD} = \\frac{3}{4} \\implies y - 4 = \\frac{3}{4}(x + 3) \\implies 3x - 4y + 25 = 0',
      },
    ],
    finalAnswer: '(1) $BC: 4x + 3y - 25 = 0$　(2) $CD: 3x - 4y + 25 = 0$',
    pitfalls: [
      '把點 $D$ 坐標誤算成 $(3, -4)$（那會跑進第四象限，題目圖形在逆時針第一／二象限上方！）。',
      '求 $CD$ 時忘記平行斜率不變，誤再套一次倒數變號。',
    ],
    practice: {
      prompt: '【關鍵步驟檢核】若正方形 $ABCD$ 逆時針排列，$A(0,0)$、$B(4,3)$，將 $AB$ 逆時針旋轉 $90^\\circ$ 後，頂點 $D$ 的坐標為何？（格式如 `(-3,4)`）',
      placeholder: '輸入坐標，例如 (-3,4)',
      acceptableAnswers: ['(-3,4)'],
      answerDisplay: '$(-3, 4)$',
      hints: [
        '往右 $4$、往上 $3$ 的線段，逆時針轉 $90^\\circ$ 後，原本「往右」會變成「往上」，「往上」會變成「往左」！',
        '所以 $x$ 坐標變成 $-3$，$y$ 坐標變成 $+4$。',
        '檢查 $m_{AD} = -\\frac{4}{3}$，跟 $m_{AB} = \\frac{3}{4}$ 相乘剛好等於 $-1$！',
      ],
      fullExplanation: '$(x, y) = (4, 3)$ 繞原點逆時針旋轉 $90^\\circ$ 為 $(-y, x) = (-3, 4)$。',
    },
    commonErrors: [
      {
        wrongPattern: '(3,-4)',
        keywords: ['(3,-4)', '(-4,3)'],
        diagnosis: '方向轉成順時針，或者數字 $3, 4$ 沒對調喔！',
        guidingQuestion: '從第一象限的 $(4, 3)$ 逆時針轉 $90^\\circ$ 會轉進第幾象限？那個象限的 $x, y$ 正負號是什麼？',
      },
    ],
  },
  {
    id: 'p4-1-06',
    section: '4-1',
    tag: '4-1 習題 10（截斷補全）',
    isErrataCorrected: true,
    errataNote: '已修正原講義第 412 行習題 10(2) 結尾截斷之算式（補全 $2a - 1 = 11 \\implies 2a = 12 \\implies a = 6$）。',
    difficulty: 2,
    title: '一般式直線的上下與左右平移',
    relatedConceptId: 'c4-1-3',
    statement:
      '(1) 將直線 $2x + 3y - 1 = 0$ 往下平移 $4$ 單位，試求新的直線方程式。\n(2) 承 (1)，若將原直線 $2x + 3y - 1 = 0$ 往左平移 $a$ 單位也能得到完全相同的直線，試求 $a$ 的值。',
    keywords: [
      { text: '一般式往下平移 4', meaning: '口訣「上加下減改 $y$」：向下移 $4$ 就把 $y$ 換成 $(y + 4)$！也可以先改寫成斜截式再 $-4$！' },
      { text: '往左平移 a 單位', meaning: '口訣「左加右減改 $x$」：把方程式裡的 $x$ 整組換成 $(x + a)$（注意外面的係數 $2$ 也要乘進去）！' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: '解 (1)：利用「下移改 $y \\to y + 4$」直接算出新直線',
        why: '用一般式替換法最快：往下移 $4$ 就是把 $y$ 換成 $(y+4)$；也可以先換成 $y = -\\frac{2}{3}x + \\frac{1}{3}$ 再整條減 $4$，兩招答案一模一樣！',
        math: '2x + 3(y + 4) - 1 = 0 \\implies 2x + 3y + 12 - 1 = 0 \\implies 2x + 3y + 11 = 0',
      },
      {
        stepNumber: 2,
        title: '解 (2)：把原直線往左移 $a$（改 $x \\to x + a$），再與 (1) 比較常數項',
        why: '向左移 $a$ 要把 $x$ 替換成 $(x + a)$，乘開後是 $2x + 3y + (2a - 1) = 0$。既然跟 (1) 是同一條直線，常數項 $(2a - 1)$ 必須等於 $11$！',
        math: '2(x + a) + 3y - 1 = 0 \\implies 2x + 3y + (2a - 1) = 0 \\implies 2a - 1 = 11 \\implies 2a = 12 \\implies \\therefore a = 6',
        miniTip: '幾何直覺檢驗：左移 $6$ 格會讓直線往左邊（斜率負的方向下方）跑，跟下移 $4$ 格剛好重疊（$\\frac{4}{6} = \\frac{2}{3}$ 剛好等於斜率大小！）',
      },
    ],
    finalAnswer: '(1) $2x + 3y + 11 = 0$　(2) $a = 6$',
    pitfalls: [
      '把「往左移 $a$」直接錯算成常數項 $+a$，忘記 $x$ 前面有係數 $2$ 要乘成 $+2a$！',
      '一般式改 $y$ 時方向弄反，下移 $4$ 錯代成 $(y - 4)$（若改成 $y=\\dots$ 式子再減 $4$ 就不會搞反！）。',
    ],
    practice: {
      prompt: '【類題練習】將直線 $2x + 3y - 1 = 0$ 「往右平移 $1$ 單位、再往上平移 $2$ 單位」整理為 $2x + 3y + c = 0$，請問常數項 $c$ 是多少？',
      placeholder: '輸入整數',
      acceptableAnswers: ['-9'],
      answerDisplay: '$-9$（新直線為 $2x + 3y - 9 = 0$）',
      hints: [
        '右移 $1$ 把 $x$ 換成 $(x - 1)$；上移 $2$ 把 $y$ 換成 $(y - 2)$。',
        '代入原式：$2(x - 1) + 3(y - 2) - 1 = 0$。',
        '展開常數項：$-2 - 6 - 1 = -9$！',
      ],
      fullExplanation: '$2(x-1)+3(y-2)-1=0 \\implies 2x+3y-9=0$，故 $c = -9$。',
    },
    commonErrors: [
      {
        wrongPattern: '7',
        keywords: ['7', 'x+1', 'y+2'],
        diagnosis: '平移代換符號相反囉！右移把 $x$ 換成 $(x-1)$、上移把 $y$ 換成 $(y-2)$ 喔！',
        guidingQuestion: '想驗證上移有沒有寫錯，可以先把原式寫成斜截式 $y = -\\frac{2}{3}x + \\frac{1}{3}$，再往右移 $1$、最後 $+2$ 算算看常數項！',
      },
    ],
  },
];
