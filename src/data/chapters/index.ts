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
];
