import type { ChapterData } from '../../types/curriculum';
import { CH1_CONCEPTS } from './ch1/concepts';
import { CH1_PROBLEMS } from './ch1/problems';
import { CH1_MISTAKES } from './ch1/mistakes';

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
];
