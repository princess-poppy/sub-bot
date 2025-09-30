import { soButtonsPet } from '../../scripts/soButtonsPet.mjs';

describe('soButtonsPet regex tests', () => {
  test('should match "so" case insensitive', () => {
    expect(soButtonsPet.regex.test('So')).toBe(true);
    expect(soButtonsPet.regex.test('sO')).toBe(true);
    expect(soButtonsPet.regex.test('so')).toBe(true);
    expect(soButtonsPet.regex.test('SO')).toBe(true);
  });
  test('should match "so(punctuation)"', () => {
    expect(soButtonsPet.regex.test('So?')).toBe(true);
    expect(soButtonsPet.regex.test('So!')).toBe(true);
    expect(soButtonsPet.regex.test('So:')).toBe(true);
    expect(soButtonsPet.regex.test('So.')).toBe(true);
  });

  test('should match "so there I was" case insensitive', () => {
    expect(soButtonsPet.regex.test('So there I was')).toBe(true);
    expect(soButtonsPet.regex.test('sO there I was')).toBe(true);
    expect(soButtonsPet.regex.test('so there I was')).toBe(true);
    expect(soButtonsPet.regex.test('SO there I was')).toBe(true);
  });

  test('should match "||so||" case insensitive', () => {
    expect(soButtonsPet.regex.test('||So||')).toBe(true);
    expect(soButtonsPet.regex.test('||SO||')).toBe(true);
    expect(soButtonsPet.regex.test('||sO||')).toBe(true);
    expect(soButtonsPet.regex.test('||so||')).toBe(true);
  });

  test('should match "||so(punctuation)||"', () => {
    expect(soButtonsPet.regex.test('||So?||')).toBe(true);
    expect(soButtonsPet.regex.test('||So!||')).toBe(true);
    expect(soButtonsPet.regex.test('||So:||')).toBe(true);
    expect(soButtonsPet.regex.test('||So.||')).toBe(true);
  });

  test('should match "||so there I was||" case insensitive', () => {
    expect(soButtonsPet.regex.test('||So there I was||')).toBe(true);
    expect(soButtonsPet.regex.test('||SO there I was||')).toBe(true);
    expect(soButtonsPet.regex.test('||sO there I was||')).toBe(true);
    expect(soButtonsPet.regex.test('||so there I was||')).toBe(true);
  });

  test('should NOT match "sometimes" or "||sometimes||"', () => {
    expect(soButtonsPet.regex.test('sometimes')).toBe(false);
    expect(soButtonsPet.regex.test('||sometimes||')).toBe(false);
  });

  test('should NOT match unrelated text', () => {
    expect(soButtonsPet.regex.test('random text')).toBe(false);
    expect(soButtonsPet.regex.test('hi there')).toBe(false);
    expect(soButtonsPet.regex.test('||yo what\'s up||')).toBe(false);
  });
});

describe('soButtonsPet execute() tests', () => {
  let mockMessage;

  beforeEach(() => {
    mockMessage = {
      author: { id: '290659429605703683' },
      content: '',
      reply: jest.fn(),
    };
  });

  test('should reply with "Buttons" for non-spoiler "So"', () => {
    mockMessage.content = 'So';
    soButtonsPet.execute(mockMessage);
    expect(mockMessage.reply).toHaveBeenCalledWith('Buttons');
  });

  test('should reply with "||Buttons||" for spoiler "||So||"', () => {
    mockMessage.content = '||So||';
    soButtonsPet.execute(mockMessage);
    expect(mockMessage.reply).toHaveBeenCalledWith('||Buttons||');
  });

  test('should NOT reply if author ID does not match', () => {
    mockMessage.author.id = '123456789'; // Different author
    mockMessage.content = 'So';
    soButtonsPet.execute(mockMessage);
    expect(mockMessage.reply).not.toHaveBeenCalled();
  });
});
