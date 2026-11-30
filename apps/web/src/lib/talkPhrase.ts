export type TalkCategory = 'Food' | 'Emotions' | 'Activities' | 'Needs';
export type TalkLanguage = 'en' | 'fil';

export interface TalkCard {
  category: TalkCategory;
  label: string;
  label_fil: string | null;
}

function joinEnglish(items: string[]): string {
  if (items.length < 2) return items[0] ?? '';
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(', ')}, and ${items.at(-1)}`;
}

function joinFilipino(items: string[]): string {
  if (items.length < 2) return items[0] ?? '';
  if (items.length === 2) return `${items[0]} at ${items[1]}`;
  return `${items.slice(0, -1).join(', ')}, at ${items.at(-1)}`;
}

export function talkPlaceholder(category: TalkCategory, language: TalkLanguage): string {
  const placeholders: Record<TalkCategory, Record<TalkLanguage, string>> = {
    Food: { en: 'I want ...', fil: 'Gusto ko po ng ...' },
    Emotions: { en: 'I am ...', fil: 'Pakiramdam ko po ay ...' },
    Activities: { en: 'I want to ...', fil: 'Gusto kong ...' },
    Needs: { en: 'I need ...', fil: 'Kailangan ko po ng ...' },
  };
  return placeholders[category][language];
}

export function buildTalkPhrase(cards: TalkCard[], language: TalkLanguage, emptyCategory: TalkCategory): string {
  if (cards.length === 0) return talkPlaceholder(emptyCategory, language);

  const label = (card: TalkCard) => {
    if (language === 'en' && card.category === 'Activities' && card.label === 'TV') return 'watch TV';
    return (language === 'fil' ? card.label_fil?.trim() || card.label : card.label)
      .toLowerCase()
      .replace(/\btv\b/g, 'TV');
  };
  const foods = cards.filter((card) => card.category === 'Food').map(label);
  const emotions = cards.filter((card) => card.category === 'Emotions').map(label);
  const activities = cards.filter((card) => card.category === 'Activities').map(label);
  const needs = cards.filter((card) => card.category === 'Needs' && card.label !== 'Toilet').map(label);
  const needsToilet = cards.some((card) => card.category === 'Needs' && card.label === 'Toilet');
  const join = language === 'fil' ? joinFilipino : joinEnglish;
  const sentences: string[] = [];

  if (foods.length) sentences.push(language === 'fil' ? `Gusto ko po ng ${join(foods)}.` : `I want ${join(foods)}.`);
  if (emotions.length) {
    const feeling = join(emotions);
    sentences.push(language === 'fil' ? `${feeling.charAt(0).toUpperCase()}${feeling.slice(1)} ako.` : `I am ${feeling}.`);
  }
  if (activities.length) sentences.push(language === 'fil' ? `Gusto kong ${join(activities)}.` : `I want to ${join(activities)}.`);
  if (needs.length) sentences.push(language === 'fil' ? `Kailangan ko po ng ${join(needs)}.` : `I need ${join(needs)}.`);
  if (needsToilet) {
    sentences.push(language === 'fil' ? 'Kailangan ko pong gumamit ng banyo.' : 'I need to use the bathroom.');
  }

  return sentences.join(' ');
}
