import type { Kind } from './travel'

export interface Stop {
  id: string
  label: string
  colors: string[]
  title: string
  text: string
  to?: string
  link: string
  doors?: [Kind, string][]   // instead of link: ways into the learning pages
  toy: string      // label of the button that plays with the prop
  says: string[]   // what comes back, one line per press
}

export const FIRST = 1100
export const GAP = 1500
export const WORLD = 11100
export const stopX = (i: number) => FIRST + i * GAP

export const STOPS: Stop[] = [
  {
    id: 'work', label: 'Work', colors: ['#1b2a55', '#4a9fe8', '#d9a6dd', '#f5c22f'],
    title: 'I make AI smaller',
    text: 'By day I put agents and models into production with KPMG Middle East. My research squeezes neural networks from 32-bit numbers down to 2.',
    to: '/work', link: 'See my work',
    toy: 'Squeeze the network',
    says: ['32 bits down to 8. It hardly noticed.', 'Down to 4 bits. Still sharp.', 'Down to 2 bits. This is what my paper is about.', 'Back to 32 bits. Roomy.'],
  },
  {
    id: 'videos', label: 'Videos', colors: ['#f9d45c', '#7fae3c', '#e8edf6', '#16264a'],
    title: 'A $5 chip runs this dog',
    text: 'On my channel, Fit & Predict, I give a cheap microcontroller jobs it was never meant to have. This dog lives in a simulator, but the chip steering it is real.',
    to: '/videos', link: 'See the videos',
    toy: 'Make it jump',
    says: ['It learned to walk in about nine minutes.', 'The chip steers it 50 times a second.', 'One version of its brain fell flat on its face.'],
  },
  {
    id: 'games', label: 'Games', colors: ['#b8395f', '#17b0a0', '#ff8a3c', '#4a1029'],
    title: 'This is Flop',
    text: 'He’s the mascot of Save & Quit, my tiny game studio. We’re making a cover shooter called Last Barricade.',
    to: '/games', link: 'See the game',
    toy: 'Feed Flop a file',
    says: ['Yum. 0.36 MB.', 'Another? 0.72 MB.', 'Getting full. 1.08 MB.', '1.44 MB. That’s all of me.', 'Emptied. What were we talking about?'],
  },
  {
    id: 'art', label: 'Art', colors: ['#4fe0f5', '#14ade8', '#55a866', '#ffcf33'],
    title: 'I painted all of this',
    text: 'Every sky behind you is one of my own paintings, and the pencil lines came from them too.',
    to: '/art', link: 'Open the gallery',
    toy: 'Change the canvas',
    says: ['A house on the lake.', 'Light in a forest.', 'Shooting stars over tulips.', 'Frieren, fan art.', 'A cat, a bay and sunflowers. Look familiar?'],
  },
  {
    id: 'writing', label: 'Writing', colors: ['#e4628c', '#d9a6dd', '#5fae86', '#2c5a50'],
    title: 'An AI on a $15 Pi',
    text: 'I got a language model running on a Raspberry Pi Zero, then doubled its speed without touching the processor. I write these things up.',
    to: '/writing', link: 'Read the posts',
    toy: 'Switch the numbers',
    says: ['8-bit numbers: 47.9 tokens a second.', '32-bit numbers: 24.5 tokens a second.'],
  },
  {
    id: 'learning', label: 'Learning', colors: ['#16183c', '#ffb25a', '#1d8fe0', '#8fc7f5'],
    title: 'Still learning',
    text: 'C++ until I can build a black hole, everything an AI architect should know, robots, and AI that fits on a chip. Pick a way in. The cat goes first.',
    link: '', doors: [['hole', 'C++ from scratch'], ['cloud', 'Architect’s path'], ['robots', 'Robot school'], ['edge', 'Tiny AI']],
    toy: 'Spin the signpost',
    says: ['Left: a black hole. Light bends properly round it.', 'Right: a cloud. The cat has been containerised for this.', 'Robots: a claw. It only wants a cuddle.', 'Tiny AI: the cat, squeezed onto a chip. Two bits is plenty.'],
  },
  {
    id: 'hello', label: 'Say hello', colors: ['#2b2a6b', '#7a63c7', '#d9b3f0', '#f2a0c4'],
    title: 'You made it to the end',
    text: 'I’m always up for a chat about AI, tiny hardware, games or paint.',
    link: 'Email me',
    toy: 'Open the mailbox',
    says: ['adil.mubashir@gmail.com', 'Shut again. It keeps the moths out.'],
  },
]
