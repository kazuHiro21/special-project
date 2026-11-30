import { describe, expect, it } from 'vitest';
import { buildTalkPhrase, talkPlaceholder, type TalkCard } from '../src/lib/talkPhrase';

const card = (category: TalkCard['category'], label: string, label_fil: string): TalkCard => ({
  category,
  label,
  label_fil,
});

describe('Talk phrase builder', () => {
  it('uses a placeholder appropriate to the active card category and language', () => {
    expect(talkPlaceholder('Food', 'en')).toBe('I want ...');
    expect(talkPlaceholder('Emotions', 'en')).toBe('I am ...');
    expect(talkPlaceholder('Activities', 'fil')).toBe('Gusto kong ...');
    expect(talkPlaceholder('Needs', 'fil')).toBe('Kailangan ko po ng ...');
  });

  it('joins food selections with natural conjunctions in both languages', () => {
    const foods = [
      card('Food', 'Water', 'Tubig'),
      card('Food', 'Milk', 'Gatas'),
      card('Food', 'Rice', 'Kanin'),
    ];
    expect(buildTalkPhrase(foods, 'en', 'Food')).toBe('I want water, milk, and rice.');
    expect(buildTalkPhrase(foods, 'fil', 'Food')).toBe('Gusto ko po ng tubig, gatas, at kanin.');
  });

  it('builds category-specific emotion and activity sentences', () => {
    const cards = [
      card('Emotions', 'Happy', 'Masaya'),
      card('Emotions', 'Sad', 'Malungkot'),
      card('Activities', 'Play', 'Maglaro'),
      card('Activities', 'TV', 'Manood ng TV'),
    ];
    expect(buildTalkPhrase(cards, 'en', 'Food')).toBe('I am happy and sad. I want to play and watch TV.');
    expect(buildTalkPhrase(cards, 'fil', 'Food')).toBe('Masaya at malungkot ako. Gusto kong maglaro at manood ng TV.');
  });

  it('uses needs language and a distinct bathroom request', () => {
    const cards = [
      card('Needs', 'Help', 'Tulong'),
      card('Needs', 'Toilet', 'Banyo'),
    ];
    expect(buildTalkPhrase(cards, 'en', 'Needs')).toBe('I need help. I need to use the bathroom.');
    expect(buildTalkPhrase(cards, 'fil', 'Needs')).toBe('Kailangan ko po ng tulong. Kailangan ko pong gumamit ng banyo.');
  });

});
