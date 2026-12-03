export type SectionId =
  | '1-1'
  | '1-2'
  | 'activity'
  | 'challenge'
  | '2-1'
  | '2-2'
  | '3-1'
  | '3-2'
  | '3-3'
  | '4-1'
  | '4-2';

export type VisualWidgetId =
  | 'construction'
  | 'absolute-value'
  | 'double-radical'
  | 'am-gm'
  | 'exponent-explorer'
  | 'half-life-lab'
  | 'common-log-lab'
  | 'parabola-lab'
  | 'cubic-inequality-lab'
  | 'line-halfplane-lab';

export interface PrerequisiteItem {
  topic: string;
  recap: string;
}

export interface SymbolExplanation {
  symbol: string;
  meaning: string;
}

export interface FormulaCard {
  name: string;
  latex: string;
  symbols: SymbolExplanation[];
  whenToUse: string;
  whenNotToUse: string;
}

export interface TutorBank {
  simplerExplanation: string;
  nextStepHint: string;
  socraticQuestions: string[];
  commonTrapSummary: string;
}

export interface ConceptUnit {
  id: string;
  section: string;
  order: number;
  title: string;
  subtitle: string;
  metaphor: {
    title: string;
    story: string;
  };
  prerequisites: PrerequisiteItem[];
  formulas: FormulaCard[];
  keyTakeaways: [string, string, string];
  visualWidgetId?: VisualWidgetId;
  commonTraps: string[];
  tutorBank: TutorBank;
}

export interface VerticalBlock {
  type: 'long-division' | 'decimal-subtract' | 'synthetic-division';
  caption: string;
  lines: string[];
  highlightNote?: string;
}

export interface SolutionStep {
  stepNumber: number;
  title: string;
  why: string;
  math: string;
  verticalBlock?: VerticalBlock;
  miniTip?: string;
}

export interface CommonErrorPattern {
  wrongPattern: string;
  keywords: string[];
  diagnosis: string;
  guidingQuestion: string;
}

export interface PracticeQuestion {
  prompt: string;
  placeholder: string;
  acceptableAnswers: string[];
  answerDisplay: string;
  hints: [string, string, string];
  fullExplanation: string;
}

export interface ProblemItem {
  id: string;
  section: SectionId;
  tag: string;
  isErrataCorrected?: boolean;
  errataNote?: string;
  difficulty: 1 | 2 | 3;
  title: string;
  relatedConceptId: string;
  statement: string;
  svgDiagramType?: 'grill' | 'zoo' | 'paper' | 'golden-ratio';
  keywords: {
    text: string;
    meaning: string;
  }[];
  steps: SolutionStep[];
  finalAnswer: string;
  pitfalls: string[];
  practice: PracticeQuestion;
  commonErrors: CommonErrorPattern[];
}

export interface MistakeItem {
  id: string;
  code: string;
  section: string;
  title: string;
  isFromRealHandwriting?: boolean;
  wrongExample: string;
  whyWrong: string;
  correctRule: string;
  relatedId: string;
}

export interface ChapterData {
  id: string;
  numberLabel: string;
  title: string;
  subtitle: string;
  concepts: ConceptUnit[];
  problems: ProblemItem[];
  mistakes: MistakeItem[];
}

export interface TutorContextPayload {
  kind: 'concept' | 'problem' | 'step' | 'general';
  id?: string;
  title: string;
  stepNumber?: number;
  stepTitle?: string;
  summaryText: string;
}
