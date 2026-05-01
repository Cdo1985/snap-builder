import { SnapData } from './types';
import { v4 as uuid } from 'uuid';

function makeBlock(type: any, props: any) {
  return { id: uuid(), type, props };
}

export const templates: Record<string, SnapData> = {
  'Fan Vote': {
    title: 'Fan Vote',
    blocks: [
      makeBlock('header', { text: 'Who wins?', level: 1 }),
      makeBlock('image', { src: 'https://picsum.photos/400/200', alt: 'match' }),
      makeBlock('poll', { question: 'Your pick?', options: ['Team A', 'Team B'] }),
      makeBlock('slider', { min: 0, max: 100, value: 50, label: 'Confidence' })
    ],
    theme: 'dark',
    accentColor: '#3b82f6',
    confetti: false
  },
  'Music Drop': {
    title: 'Music Drop',
    blocks: [
      makeBlock('header', { text: 'New Single', level: 1 }),
      makeBlock('artist', { name: 'Dua Lipa', bio: 'Pop sensation' }),
      makeBlock('music', { title: 'Houdini', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' }),
      makeBlock('share', { message: 'Listen to this!' })
    ],
    theme: 'light',
    accentColor: '#ec4899',
    confetti: true
  },
  'Fundraiser': {
    title: 'Fundraiser',
    blocks: [
      makeBlock('header', { text: 'Help us reach our goal', level: 1 }),
      makeBlock('progress', { value: 4500, max: 10000 }),
      makeBlock('text', { content: 'Every donation counts!' }),
      makeBlock('link', { text: 'Donate now', url: 'https://example.com/donate' })
    ],
    theme: 'light',
    accentColor: '#10b981',
    confetti: false
  },
  'Event RSVP': {
    title: 'Event RSVP',
    blocks: [
      makeBlock('header', { text: 'Annual Developer Meetup', level: 1 }),
      makeBlock('image', { src: 'https://picsum.photos/400/200', alt: 'event' }),
      makeBlock('poll', { question: 'Will you attend?', options: ['Yes', 'No', 'Maybe'] }),
      makeBlock('toggle', { label: 'Bring a +1', enabled: false })
    ],
    theme: 'dark',
    accentColor: '#f59e0b',
    confetti: false
  },
  'Top of Week': {
    title: 'Top of Week',
    blocks: [
      makeBlock('header', { text: 'Weekly Highlights', level: 1 }),
      makeBlock('barChart', { labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], values: [42, 38, 55, 61, 48] }),
      makeBlock('text', { content: 'Best day: Wednesday' })
    ],
    theme: 'light',
    accentColor: '#8b5cf6',
    confetti: false
  },
  'Two Truths and a Lie': {
    title: 'Two Truths and a Lie',
    blocks: [
      makeBlock('header', { text: 'Can you spot the lie?', level: 1 }),
      makeBlock('poll', { question: 'Which one is false?', options: ['I speak 3 languages', 'I have a twin', 'I climbed a volcano'] })
    ],
    theme: 'dark',
    accentColor: '#ef4444',
    confetti: false
  },
  'Member Welcome': {
    title: 'Member Welcome',
    blocks: [
      makeBlock('header', { text: 'Welcome to the club!', level: 1 }),
      makeBlock('image', { src: 'https://picsum.photos/400/200', alt: 'welcome' }),
      makeBlock('text', { content: 'We\'re glad you\'re here. Introduce yourself below.' }),
      makeBlock('share', { message: 'Just joined! Excited to be here.' })
    ],
    theme: 'light',
    accentColor: '#14b8a6',
    confetti: true
  },
  'Quick Poll': {
    title: 'Quick Poll',
    blocks: [
      makeBlock('header', { text: 'Quick Poll', level: 2 }),
      makeBlock('poll', { question: 'Coffee or tea?', options: ['Coffee ☕', 'Tea 🍵', 'Both'] }),
      makeBlock('switch', { label: 'Show results immediately', checked: true })
    ],
    theme: 'light',
    accentColor: '#f97316',
    confetti: false
  }
};
