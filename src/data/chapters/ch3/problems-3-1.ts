import type { ProblemItem } from '../../../types/curriculum';

export const CH3_1_PROBLEMS: ProblemItem[] = [
  {
    id: 'p3-1-01',
    section: '3-1',
    tag: '3-1 例題 1 & 習題 1',
    difficulty: 1,
    title: '多項式次數條件與兩多項式相等比較係數',
    relatedConceptId: 'c3-1-1',
    statement:
      '(1) 若多項式 $ax^3 + (a + 3)x^2 - 3$ 是 $x$ 的二次多項式，試求此多項式的首項係數。\n(2) 設 $f(x) = x^3 + (a - 1)x^2 + 2x - 3$ 與 $g(x) = x^3 - 2x^2 - bx + c + 1$ 兩多項式相等，試求 $a, b, c$。',
    keywords: [
      { text: '是二次多項式', meaning: '代表最高只能到 $x^2$，所以 $x^3$ 的係數必須強制為 $0$，且 $x^2$ 係數不為 $0$！' },
      { text: '兩多項式相等', meaning: '同次方項的係數（連同正負號）一一對應完全相同。' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: '解 (1)：先讓 $x^3$ 項消失',
        why: '因為題目指定它是「二次多項式」，代表三次項 $ax^3$ 不能存在，唯一方法就是讓它的係數 $a = 0$。',
        math: 'a = 0 \\implies \\text{原式} = (0+3)x^2 - 3 = 3x^2 - 3',
        miniTip: '檢查一下 $x^2$ 係數 $3 \\neq 0$，確定它真的是二次式，首項係數就是 $3$！',
      },
      {
        stepNumber: 2,
        title: '解 (2)：把同次方項係數一對一排好相等',
        why: '$f(x) = g(x)$ 時，$x^2$ 係數對 $x^2$ 係數、$x$ 係數對 $x$ 係數、常數對常數，千萬別漏掉前面的負號！',
        math: '\\begin{cases} a - 1 = -2 \\implies a = -1 \\\\ 2 = -b \\implies b = -2 \\\\ -3 = c + 1 \\implies c = -4 \\end{cases}',
      },
    ],
    finalAnswer: '(1) 首項係數為 $3$　(2) $a = -1, b = -2, c = -4$',
    pitfalls: [
      '比較 $2x$ 與 $-bx$ 時漏掉負號，誤寫成 $b=2$（正確應為 $-b=2 \\implies b=-2$）。',
      '做 (1) 時沒先把 $a=0$ 解出來，直接誤答首項係數是 $a$。',
    ],
    practice: {
      prompt: '【第 90 頁隨堂練習】若 $(a + 2)x^3 + 4x^2 + 5$ 是 $x$ 的二次多項式，試求 $a$ 之值：',
      placeholder: '輸入整數',
      acceptableAnswers: ['-2'],
      answerDisplay: '$-2$',
      hints: [
        '它是二次多項式，代表 $x^3$ 項不能存在。',
        '令 $x^3$ 項的係數 $a + 2 = 0$。',
        '解出 $a = -2$。',
      ],
      fullExplanation: '令 $a + 2 = 0 \\implies a = -2$，此時多項式為 $4x^2 + 5$，確為二次多項式。',
    },
    commonErrors: [
      {
        wrongPattern: '2',
        keywords: ['a=2', '2'],
        diagnosis: '是不是把移項的正負號弄反了？',
        guidingQuestion: '$a + 2 = 0$ 把 $+2$ 移到等號右邊後，應該變成 $+2$ 還是 $-2$？',
      },
    ],
  },
  {
    id: 'p3-1-02',
    section: '3-1',
    tag: '3-1 隨堂練習 & 習題 2',
    difficulty: 1,
    title: '缺項補 0 長除法求商式與餘式',
    relatedConceptId: 'c3-1-2',
    statement:
      '設 $f(x) = 2x^3 + x^2 - 3$，$g(x) = x - 2$，試求 $f(x)$ 除以 $g(x)$ 的商式與餘式。',
    keywords: [
      { text: '2x³ + x² - 3', meaning: '從 $x^3$ 跳到常數 $-3$，中間缺了 $x$ 項！做除法前一定要寫成 $+0x$！' },
      { text: '商式與餘式', meaning: '做到餘式次方比除式 $x-2$（一次）小，也就是變成常數就停止。' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: '先做缺項補 $0$ 與降冪排列',
        why: '如果直接寫 $2x^3 + x^2 - 3$，第一次相減會對不到地方！先把一次項位置留出來補上 $+0x$。',
        math: 'f(x) = 2x^3 + x^2 + 0x - 3',
      },
      {
        stepNumber: 2,
        title: '進行直式長除法並對齊次方相減',
        why: '每一步都拿「左邊剩下的最高次」除以除式的 $x$ 決定商的下一項，記得相減時「負負得正」要變號！',
        math: '2x^3 + x^2 - 3 = (x - 2)(2x^2 + 5x + 10) + 17',
        verticalBlock: {
          type: 'long-division',
          caption: '長除法對齊示範（注意一次項補 0x）',
          lines: [
            '        2x² + 5x + 10',
            '      --------------------',
            'x - 2 ) 2x³ + x² + 0x - 3  ← 缺項務必補 0x',
            '        2x³ - 4x²',
            '        ------------',
            '              5x² + 0x     ← 1 - (-4) = +5',
            '              5x² - 10x',
            '              ------------',
            '                    10x - 3',
            '                    10x - 20',
            '                    --------',
            '                         17 ← 次數 < 1 停止',
          ],
          highlightNote: '相減時常錯在 x² - (-4x²)：要算 1 - (-4) = 5x²，不是 -3x²！',
        },
      },
    ],
    finalAnswer: '商式為 $2x^2 + 5x + 10$，餘式為 $17$',
    pitfalls: [
      '被除式缺 $x$ 項沒補 $0x$，讓 $-3$ 和 $4x^2$ 或 $-10x$ 混在一起。',
      '直式相減時 $x^2 - (-4x^2)$ 錯算成 $-3x^2$。',
    ],
    practice: {
      prompt: '【習題第 3(1) 題】試求 $(x^3 + 5x^2 - 6) \\div (x + 1)$ 的「餘式」為何？',
      placeholder: '輸入整數',
      acceptableAnswers: ['-2'],
      answerDisplay: '$-2$',
      hints: [
        '被除式一樣缺 $x$ 項，要先補成 $x^3 + 5x^2 + 0x - 6$。',
        '也可以用餘式定理（除式 $x+1=0 \\implies x=-1$）直接代入驗算。',
        '$(-1)^3 + 5(-1)^2 - 6 = -1 + 5 - 6 = -2$。',
      ],
      fullExplanation: '補 $0$ 後以長除法或餘式定理代入 $x=-1$，皆得商式 $x^2+4x-4$、餘式 $-2$。',
    },
    commonErrors: [
      {
        wrongPattern: '0',
        keywords: ['0', '忘補0'],
        diagnosis: '是不是漏掉補 $0x$，或代入 $x=-1$ 時把 $(-1)^2$ 算成 $-1$ 了？',
        guidingQuestion: '$(-1)^3 = -1$、$5(-1)^2 = +5$，那 $-1 + 5 - 6$ 加起來是多少呢？',
      },
    ],
  },
  {
    id: 'p3-1-03',
    section: '3-1',
    tag: '3-1 例題 3 & 例題 4',
    difficulty: 2,
    title: '除式整除反求係數與除式縮放規律',
    relatedConceptId: 'c3-1-2',
    statement:
      '(1) 已知 $f(x) = x^3 + ax^2 + bx + 1$ 能被 $g(x) = x^2 - x + 1$ 整除，試求 $a, b$ 及商式。\n(2) 設多項式 $f(x)$ 除以 $g(x)$ 的商式為 $q(x)$、餘式為 $r(x)$，則 $f(x)$ 除以 $2g(x)$ 的商式與餘式分別為何？',
    keywords: [
      { text: 'g(x) 整除 f(x)', meaning: '代表長除法做到最後的「餘式」必須是零多項式 $0x + 0$！' },
      { text: '除以 2g(x)', meaning: '寫出除法原理 $f(x) = g(x)q(x) + r(x)$，把 $2$ 塞給 $g(x)$ 就要乘回 $\\frac{1}{2}$ 給 $q(x)$ 保持平衡！' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: '解 (1)：用長除法求出含 $a,b$ 的餘式，令係數全為 $0$',
        why: '除式 $x^2 - x + 1$ 是二次式，我們用長除法推到一次式餘式，再令一次項與常數項都等於 $0$。',
        math: 'r(x) = (b + a)x - a = 0 \\implies a = 0,\\; b = 0\\text{，商式為 } x + (a+1) = x + 1',
        verticalBlock: {
          type: 'long-division',
          caption: '含未知數之長除法對齊',
          lines: [
            '             x + (a + 1)',
            '           -----------------------------',
            'x² - x + 1 ) x³ +      ax² +      bx + 1',
            '             x³ -       x² +       x',
            '             ---------------------------',
            '                 (a + 1)x² + (b - 1)x + 1',
            '                 (a + 1)x² - (a + 1)x + (a + 1)',
            '                 -------------------------------',
            '                             (b + a)x - a  ← 令為 0x + 0',
          ],
          highlightNote: '由 -a = 0 得 a = 0，再由 b + a = 0 得 b = 0！',
        },
      },
      {
        stepNumber: 2,
        title: '解 (2)：用恆等式改寫除法原理看清「餘式不變」',
        why: '不要用猜的！把 $f(x) = g(x)q(x) + r(x)$ 的第一項乘上 $2$ 又乘上 $\\frac{1}{2}$ 維持原值不變。',
        math: 'f(x) = [2g(x)] \\cdot \\left[\\frac{1}{2}q(x)\\right] + r(x)',
        miniTip: '原本餘式次方就比 $g(x)$ 小，$2g(x)$ 次方不變，所以 $r(x)$ 依然是合法餘式，完全不用動！',
      },
    ],
    finalAnswer: '(1) $a = 0, b = 0$，商式為 $x + 1$　(2) 商式為 $\\frac{1}{2}q(x)$，餘式仍為 $r(x)$',
    pitfalls: [
      '第 (2) 小題除式變 $2$ 倍，誤以為商式也變 $2$ 倍（其實要縮小成 $\\frac{1}{2}$ 倍才平衡）。',
      '第 (2) 小題把餘式也跟著乘上 $\\frac{1}{2}$。',
    ],
    practice: {
      prompt: '【例題 4(2) ＆ 習題 6】承題，若 $f(x)$ 除以 $g(x)$ 商式為 $q(x)$、餘式為 $r(x)$，則 $f(x)$ 除以 $\\frac{1}{3}g(x)$ 時，新商式是原本 $q(x)$ 的幾倍？（輸入數字）',
      placeholder: '輸入整數',
      acceptableAnswers: ['3'],
      answerDisplay: '$3$ 倍（即 $3q(x)$，餘式仍為 $r(x)$）',
      hints: [
        '寫出 $f(x) = \\left[\\frac{1}{3}g(x)\\right] \\cdot [ \\quad ] + r(x)$。',
        '括號裡要放幾倍的 $q(x)$，乘起來才會剛好消掉 $\\frac{1}{3}$？',
        '$\\frac{1}{3} \\times 3 = 1$，所以商式變成 $3q(x)$！',
      ],
      fullExplanation: '$f(x) = [\\frac{1}{3}g(x)]\\cdot [3q(x)] + r(x)$，故商式為原本的 $3$ 倍，餘式不變。',
    },
    commonErrors: [
      {
        wrongPattern: '1/3',
        keywords: ['1/3', '三分之一'],
        diagnosis: '方向弄反囉！除式「縮小成 $\\frac{1}{3}$」，每份變小了，分出來的商應該會變大還是變小？',
        guidingQuestion: '要讓 $\\left(\\frac{1}{3}g(x)\\right) \\times (\\text{新商式})$ 乘回原本的 $g(x)q(x)$，新商式該放 $3q(x)$ 還是 $\\frac{1}{3}q(x)$？',
      },
    ],
  },
  {
    id: 'p3-1-04',
    section: '3-1',
    tag: '3-1 例題 5 & 例題 6',
    difficulty: 2,
    title: '綜合除法與連續綜合除法改寫 $(x-c)$ 次方和',
    relatedConceptId: 'c3-1-3',
    statement:
      '(1) 利用綜合除法求 $f(x) = 2x^3 + 3x^2 + 4x - 1$ 除以 $x + 1$ 的商式及餘式。\n(2) 若 $2x^3 + x^2 - 3x + 1 = a(x - 2)^3 + b(x - 2)^2 + c(x - 2) + d$，試求常數 $a, b, c, d$。',
    keywords: [
      { text: '除以 x + 1', meaning: '令 $x + 1 = 0$，綜合除法右邊隔線要放 $-1$（不是 $+1$）！' },
      { text: '(x - 2)³ + ... + d', meaning: '看到同一個 $(x-2)$ 降次展開，立刻用「連續綜合除法」一直除以 $x-2$（右邊放 $2$）！' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: '解 (1)：用綜合除法除以 $x+1$（右側放 $-1$）',
        why: '首項係數 $2$ 直接落下來，接著「乘以 $-1$ 放到下一格，上下相加」，做到最後一格就是餘式！',
        math: '2x^3+3x^2+4x-1 = (x+1)(2x^2+x+3) - 4',
        verticalBlock: {
          type: 'synthetic-division',
          caption: '綜合除法（x + 1 = 0 ⇒ 右側放 -1）',
          lines: [
            '  2  +3  +4  -1 | -1',
            '     -2  -1  -3 |',
            '  --------------+----',
            '  2  +1  +3 | -4  ← 餘式為 -4',
          ],
          highlightNote: '前面三格 2, +1, +3 就是商式係數：2x² + x + 3！',
        },
      },
      {
        stepNumber: 2,
        title: '解 (2)：連續綜合除法除以 $x-2$（右側放 $2$），由右往左讀出 $d,c,b,a$',
        why: '第一次餘數就是最外面的常數 $d$，把商繼續除以 $(x-2)$ 的餘數就是 $c$，再除一次餘數是 $b$，最後剩下的商就是 $a$！',
        math: '2x^3+x^2-3x+1 = 2(x-2)^3 + 13(x-2)^2 + 25(x-2) + 15',
        verticalBlock: {
          type: 'synthetic-division',
          caption: '連續綜合除法（由下往上 / 由右往左依序讀出 d, c, b, a）',
          lines: [
            '  2  +1  -3   +1 | 2',
            '     +4 +10  +14 |',
            '  ---------------+----',
            '  2  +5  +7 | +15  ← d = 15',
            '     +4 +18 |',
            '  ----------+----',
            '  2  +9 | +25      ← c = 25',
            '     +4 |',
            '  ------+----',
            '  2 | +13          ← b = 13',
            '  ↑',
            '  a = 2',
          ],
          highlightNote: '記住順序：最右邊第一個餘數永遠是最沒括號的常數項 d！',
        },
      },
    ],
    finalAnswer: '(1) 商式 $2x^2 + x + 3$，餘式 $-4$　(2) $a = 2, b = 13, c = 25, d = 15$',
    pitfalls: [
      '除以 $x+1$ 時右邊錯放 $+1$。',
      '把 $a,b,c,d$ 順序讀反，將最後的餘數誤當成 $d$。',
    ],
    practice: {
      prompt: '【習題第 8 題】若 $4x^3 - 6x^2 - 2x + 3 = a(x + 1)^3 + b(x + 1)^2 + c(x + 1) + d$，試求常數項 $d$ 的值：',
      placeholder: '輸入整數',
      acceptableAnswers: ['-5'],
      answerDisplay: '$-5$',
      hints: [
        '常數項 $d$ 就是多項式除以 $x+1$ 的第一個餘數（也等於 $f(-1)$）！',
        '將 $x = -1$ 代入 $4(-1)^3 - 6(-1)^2 - 2(-1) + 3$。',
        '$-4 - 6 + 2 + 3 = -5$。',
      ],
      fullExplanation: '做連續綜合除法（右放 $-1$）得第一層餘數 $d = f(-1) = -4 - 6 + 2 + 3 = -5$（全組為 $a=4,b=-18,c=22,d=-5$）。',
    },
    commonErrors: [
      {
        wrongPattern: '5',
        keywords: ['-1', '放+1', '1'],
        diagnosis: '算成代入 $x=+1$ 囉！題目括號是 $(x+1)$，令它為 $0$ 應該代入 $x=-1$。',
        guidingQuestion: '若把 $x = -1$ 代入 $4x^3 - 6x^2 - 2x + 3$，$-6(-1)^2$ 的結果是 $+6$ 還是 $-6$？',
      },
    ],
  },
  {
    id: 'p3-1-05',
    section: '3-1',
    tag: '3-1 例題 8 & p.100 隨堂',
    difficulty: 2,
    title: '餘式定理速算高次式餘數與求 $f(c)$',
    relatedConceptId: 'c3-1-3',
    statement:
      '(1) 試求 $f(x) = 128x^7 + 4x^2 - 2x + 1$ 除以 $2x - 1$ 的餘式。\n(2) 設多項式 $g(x) = x^4 + 8x^3 + 9x^2 + 27x + 89$，試利用綜合除法求 $g(-7)$。',
    keywords: [
      { text: '除以 2x - 1 的餘式', meaning: '只問餘式不問商！直接令 $2x-1=0 \\implies x=\\frac{1}{2}$ 代入 $f(x)$！' },
      { text: '求 g(-7)', meaning: '直接算 $(-7)^4$ 數字超大容易算錯！改用綜合除法求「除以 $x+7$ 的餘式」一秒解決！' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: '解 (1)：令除式 $2x - 1 = 0$ 代入餘式定理',
        why: '由餘式定理，$f(x)$ 除以 $ax-b$ 的餘式就是 $f\\!\\left(\\frac{b}{a}\\right)$。注意到 $128$ 剛好是 $2^7$，代入 $\\frac{1}{2}$ 會直接約分超漂亮！',
        math: 'f\\!\\left(\\frac{1}{2}\\right) = 128\\left(\\frac{1}{2}\\right)^7 + 4\\left(\\frac{1}{2}\\right)^2 - 2\\left(\\frac{1}{2}\\right) + 1 = 1 + 1 - 1 + 1 = \\therefore 2',
      },
      {
        stepNumber: 2,
        title: '解 (2)：把求 $g(-7)$ 反過來做「除以 $x+7$」綜合除法',
        why: '因為 $g(-7)$ 就等於 $g(x)$ 除以 $x - (-7)$（即 $x+7$）的餘式，用綜合除法一路乘 $-7$ 加減，完全不用算大次方！',
        math: 'g(-7) = -2',
        verticalBlock: {
          type: 'synthetic-division',
          caption: '用綜合除法秒算 g(-7)（右側放 -7）',
          lines: [
            '  1   +8   +9  +27  +89 | -7',
            '      -7   -7  -14  -91 |',
            '  ----------------------+----',
            '  1   +1   +2  +13 | -2 ← 餘式即為 g(-7)',
          ],
          highlightNote: '只靠兩位數心算就能完成，比硬算 (-7)⁴ 安全十倍！',
        },
      },
    ],
    finalAnswer: '(1) 餘式為 $2$　(2) $g(-7) = -2$',
    pitfalls: [
      '除以 $2x-1$ 時誤代入 $x=1$ 而不是 $x=\\frac{1}{2}$。',
      '算 $g(-7)$ 時綜合除法右邊放成 $+7$。',
    ],
    practice: {
      prompt: '【習題第 4(1) 題】已知 $f(x) = x^3 - 8x^2 + x - 85$，試用綜合除法求 $f(9)$ 的值：',
      placeholder: '輸入整數',
      acceptableAnswers: ['5'],
      answerDisplay: '$5$',
      hints: [
        '$f(9)$ 等於 $f(x)$ 除以 $x - 9$ 的餘式，綜合除法右側放 $+9$。',
        '第一列係數寫 `1, -8, 1, -85`，掉下 $1$，乘 $9$ 加 $-8$ 得 $1$。',
        '再乘 $9$ 加 $1$ 得 $10$，最後 $10 \\times 9 + (-85) = 90 - 85 = 5$！',
      ],
      fullExplanation: '綜合除法右側放 $9$，得商式係數 $1, 1, 10$，餘式為 $90 - 85 = 5$，故 $f(9) = 5$。',
    },
    commonErrors: [
      {
        wrongPattern: '-5',
        keywords: ['-5', '85-90'],
        diagnosis: '最後一步正負號反囉！是 $-85 + 90$ 還是 $85 - 90$？',
        guidingQuestion: '最後一格上面是 $-85$，下面放 $+90$，兩者相加應該正的還是負的？',
      },
    ],
  },
  {
    id: 'p3-1-06',
    section: '3-1',
    tag: '3-1 例題 9 & 例題 11',
    difficulty: 3,
    title: '二次除式假設一次餘式與因式定理反求三次式',
    relatedConceptId: 'c3-1-3',
    statement:
      '(1) 設多項式 $f(x)$ 除以 $x - 1$ 的餘式為 $2$，除以 $x - 2$ 的餘式為 $4$，求 $f(x)$ 除以 $(x - 1)(x - 2)$ 的餘式。\n(2) 若三次多項式 $g(x)$ 滿足 $g(1) = 0$、$g(2) = 0$、$g(3) = 2$、$g(0) = 1$，試求 $g(x)$。',
    keywords: [
      { text: '除以 (x - 1)(x - 2)', meaning: '除式是「二次式」，餘式次方比除式小，一定要假設成一次式 $ax + b$！' },
      { text: 'g(1) = 0 且 g(2) = 0', meaning: '由因式定理立刻知道 $g(x)$ 一定有 $(x-1)(x-2)$ 這個因式，剩下只需多乘一個一次式 $(ax+b)$！' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: '解 (1)：假設餘式為 $ax + b$，代入 $x=1, 2$ 解聯立',
        why: '因為 $(x-1)(x-2)$ 是二次式，餘式最多一次。寫出除法原理 $f(x) = (x-1)(x-2)q(x) + ax + b$，代 $x=1$ 與 $x=2$ 可以把未知的商式 $q(x)$ 整個消成 $0$！',
        math: '\\begin{cases} f(1) = 0 + a + b = 2 \\\\ f(2) = 0 + 2a + b = 4 \\end{cases} \\implies a = 2,\\; b = 0 \\implies \\text{餘式為 } 2x',
      },
      {
        stepNumber: 2,
        title: '解 (2)：由因式定理假設 $g(x) = (x - 1)(x - 2)(ax + b)$',
        why: '題目給了兩個函數值為 $0$ 的點，等於直接幫你分解出兩個因式！因為 $g(x)$ 是三次多項式，最後只差一個一次因式 $(ax+b)$。',
        math: '\\begin{cases} g(0) = (-1)(-2)b = 1 \\implies b = \\frac{1}{2} \\\\ g(3) = (2)(1)(3a + \\frac{1}{2}) = 2 \\implies 3a + \\frac{1}{2} = 1 \\implies a = \\frac{1}{6} \\end{cases}',
        miniTip: '展開驗算：$g(x) = \\frac{1}{6}(x-1)(x-2)(x+3) = \\frac{1}{6}x^3 - \\frac{7}{6}x + 1$。',
      },
    ],
    finalAnswer: '(1) 餘式為 $2x$　(2) $g(x) = \\frac{1}{6}(x-1)(x-2)(x+3)$（或 $\\frac{1}{6}x^3 - \\frac{7}{6}x + 1$）',
    pitfalls: [
      '第 (1) 題把除以二次式的餘式誤設為單一常數 $r$（必須設 $ax+b$ 才有一點空間）。',
      '第 (2) 題忘記「三次多項式」需要乘上 $(ax+b)$，只寫成 $a(x-1)(x-2)$ 變成二次式！',
    ],
    practice: {
      prompt: '【習題第 9(1) 題】設 $f(x)$ 除以 $x-2$ 餘 $2$，除以 $x-3$ 餘 $5$，則 $f(x)$ 除以 $x^2-5x+6$ 的餘式為何？（格式如 `2x+1`）',
      placeholder: '輸入一次多項式，例如 3x-4',
      acceptableAnswers: ['3x-4'],
      answerDisplay: '$3x - 4$',
      hints: [
        '先把除式因式分解：$x^2 - 5x + 6 = (x - 2)(x - 3)$。',
        '設餘式為 $ax + b$，由 $f(2)=2$ 與 $f(3)=5$ 列聯立：$2a+b=2$ 且 $3a+b=5$。',
        '兩式相減得 $a = 3$，代回得 $b = -4$，餘式為 $3x - 4$！',
      ],
      fullExplanation: '設 $f(x)=(x-2)(x-3)q(x)+ax+b$，代入 $x=2,3$ 得 $2a+b=2, 3a+b=5$，解得 $a=3, b=-4$，餘式為 $3x-4$。',
    },
    commonErrors: [
      {
        wrongPattern: '3x+4',
        keywords: ['3x+4', 'b=4'],
        diagnosis: '$a=3$ 算對囉！但代回 $2a + b = 2$ 解 $b$ 時移項正負號出錯了！',
        guidingQuestion: '把 $a = 3$ 代入 $2(3) + b = 2$，得到 $6 + b = 2$，那 $b$ 是 $+4$ 還是 $-4$？',
      },
    ],
  },
];
