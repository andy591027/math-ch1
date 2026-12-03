import type { ChapterData } from '../../types/curriculum';
import { CH1_CONCEPTS } from './ch1/concepts';
import { CH1_PROBLEMS } from './ch1/problems';
import { CH1_MISTAKES } from './ch1/mistakes';
import { CH2_CONCEPTS } from './ch2/concepts';
import { CH2_PROBLEMS } from './ch2/problems';
import { CH2_MISTAKES } from './ch2/mistakes';
import { CH2_2_CONCEPTS } from './ch2/concepts-2-2';
import { CH2_2_PROBLEMS } from './ch2/problems-2-2';
import { CH2_2_MISTAKES } from './ch2/mistakes-2-2';
import { CH3_1_CONCEPTS } from './ch3/concepts-3-1';
import { CH3_2_CONCEPTS } from './ch3/concepts-3-2';
import { CH3_3_CONCEPTS } from './ch3/concepts-3-3';
import { CH3_1_PROBLEMS } from './ch3/problems-3-1';
import { CH3_2_PROBLEMS } from './ch3/problems-3-2';
import { CH3_3_PROBLEMS } from './ch3/problems-3-3';
import { CH3_MISTAKES } from './ch3/mistakes';
import { CH4_1_CONCEPTS } from './ch4/concepts-4-1';
import { CH4_2_CONCEPTS } from './ch4/concepts-4-2';
import { CH4_1_PROBLEMS } from './ch4/problems-4-1';
import { CH4_2_PROBLEMS } from './ch4/problems-4-2';
import { CH4_MISTAKES } from './ch4/mistakes';

export const CHAPTERS: ChapterData[] = [
  {
    id: 'ch1',
    numberLabel: '第 1 章',
    title: '數與式',
    subtitle: '1-1 數與數線 ＋ 1-2 式的運算 ＋ 學習活動與攻頂練習',
    concepts: CH1_CONCEPTS,
    problems: CH1_PROBLEMS,
    mistakes: CH1_MISTAKES,
  },
  {
    id: 'ch2',
    numberLabel: '第 2 章',
    title: '指數與對數',
    subtitle: '2-1 指數 ＋ 2-2 常用對數 ＋ 噪音分貝與攻頂練習',
    concepts: [...CH2_CONCEPTS, ...CH2_2_CONCEPTS],
    problems: [...CH2_PROBLEMS, ...CH2_2_PROBLEMS],
    mistakes: [...CH2_MISTAKES, ...CH2_2_MISTAKES],
  },
  {
    id: 'ch3',
    numberLabel: '第 3 章',
    title: '多項式函數',
    subtitle: '3-1 多項式運算 ＋ 3-2 簡單多項式函數 ＋ 3-3 三次函數與不等式',
    concepts: [...CH3_1_CONCEPTS, ...CH3_2_CONCEPTS, ...CH3_3_CONCEPTS],
    problems: [...CH3_1_PROBLEMS, ...CH3_2_PROBLEMS, ...CH3_3_PROBLEMS],
    mistakes: CH3_MISTAKES,
  },
  {
    id: 'ch4',
    numberLabel: '第 4 章',
    title: '直線方程式',
    subtitle: '4-1 直線方程式與斜率 ＋ 4-2 距離公式與二元一次不等式',
    concepts: [...CH4_1_CONCEPTS, ...CH4_2_CONCEPTS],
    problems: [...CH4_1_PROBLEMS, ...CH4_2_PROBLEMS],
    mistakes: CH4_MISTAKES,
  },
];
