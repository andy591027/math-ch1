import type { ChapterData } from '../../types/curriculum';
import { CH1_CONCEPTS } from './ch1/concepts';
import { CH1_PROBLEMS } from './ch1/problems';
import { CH1_MISTAKES } from './ch1/mistakes';
import { CH2_CONCEPTS } from './ch2/concepts';
import { CH2_PROBLEMS } from './ch2/problems';
import { CH2_MISTAKES } from './ch2/mistakes';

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
    title: '2-1 指數',
    subtitle: '整數指數、分數開根號指數、無理數半衰期 ＆ 科學記號有效數字',
    concepts: CH2_CONCEPTS,
    problems: CH2_PROBLEMS,
    mistakes: CH2_MISTAKES,
  },
];
