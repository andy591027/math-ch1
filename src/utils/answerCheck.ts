export function normalizeMathAnswer(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/，/g, ',')
    .replace(/（/g, '(')
    .replace(/）/g, ')')
    .replace(/［/g, '[')
    .replace(/］/g, ']')
    .replace(/＝/g, '=')
    .replace(/＞/g, '>')
    .replace(/＜/g, '<')
    .replace(/≧/g, '>=')
    .replace(/≦/g, '<=')
    .replace(/≥/g, '>=')
    .replace(/≤/g, '<=')
    .replace(/×/g, 'x')
    .replace(/∞/g, 'infinity');
}

export function checkPracticeAnswer(userInput: string, acceptableAnswers: string[]): boolean {
  const normUser = normalizeMathAnswer(userInput);
  if (!normUser) return false;
  return acceptableAnswers.some((ans) => normalizeMathAnswer(ans) === normUser);
}
