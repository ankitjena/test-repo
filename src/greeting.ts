export const DEFAULT_SUBJECT = "TypeScript";

export function createGreeting(subject = DEFAULT_SUBJECT): string {
  const normalizedSubject = subject.trim() || DEFAULT_SUBJECT;

  return `Hello, ${normalizedSubject}!`;
}
