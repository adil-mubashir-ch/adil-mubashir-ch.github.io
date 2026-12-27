export interface Video { id: string; title: string; text: string }

// Newest first. The first one is the big feature on the home and videos pages.
export const LATEST: Video[] = [
  { id: '9GlDG2-4b6w', title: 'This Laptop AI Runs Its Own Brain Three Times', text: 'An open model sends every word through the middle of its brain three times. A small puzzle shows what the extra laps buy: 34% right with one, 95% with three.' },
  { id: '8JNpFLx-bfQ', title: 'I Evolved a Starship Until It Could Land Itself', text: '3.7 million simulated flights, and nobody showed it how.' },
  { id: 'al3TjNRgApk', title: 'This $5 Chip Plays Chess. It Never Thinks Ahead.', text: 'One look at the board, one move. Then 156 games against a rival that calculates.' },
  { id: 'zIatNWfin1w', title: 'This $5 Chip Has a Hidden Radio. Now It Speaks 4G.', text: 'No modem chip and no plastic SIM, just a radio path missing from the datasheet.' },
]

export const GROUPS: { title: string; text: string; videos: Video[] }[] = [
  {
    title: 'Jobs I’ve given a $5 chip',
    text: 'The ESP32-S3 is a microcontroller meant for light switches and sensors. I keep asking it to do more.',
    videos: [
      { id: 'P2CoIORCUK4', title: 'Fly a drone', text: 'Trained in two minutes on a rented GPU, then flown by the chip a hundred times a second.' },
      { id: 'wwJa3wPJ_Aw', title: 'Walk a robot dog', text: 'A simulated Unitree Go1, driven by the board over USB.' },
      { id: 'fqWeVdzlqIk', title: 'Solve an unseen maze', text: 'No map and no GPS. Six laser distance sensors and a memory.' },
      { id: 'g0Nb49Ib5a4', title: 'Run a real fly’s brain', text: '48,311 neurons of a fruit fly, steering a virtual one away from a ball.' },
      { id: 'gpGjsBC1yko', title: 'Spot a person', text: 'It took 26 seconds at first. By the end it managed 7.4 looks a second.' },
      { id: 'o8w7MUj1FfU', title: 'Be a Pokédex', text: 'Ask it “what is this?” and it names the thing and draws it.' },
      { id: 'svpFmaCWJ4g', title: 'Be a desktop computer', text: 'Windows, a terminal, a chatbot and a camera AI, with every pixel drawn by the chip.' },
      { id: 'al3TjNRgApk', title: 'Play chess', text: 'A chess transformer with 6.2 million numbers and no internet.' },
    ],
  },
  {
    title: 'Trained, evolved and shrunk',
    text: 'Simulators, small brains and a $15 Raspberry Pi.',
    videos: [
      { id: '8JNpFLx-bfQ', title: 'Evolving a Starship', text: 'Would evolution find the belly flop on its own?' },
      { id: '9KKSfwF-nRQ', title: 'How few neurons keep a robot standing?', text: 'I taught one to balance, then cut its brain until it fell over.' },
      { id: 'h_GckhiPqeA', title: 'A $15 computer with 22 MB eyes', text: 'It describes a photo in about four seconds, offline. It also called a corgi a cow.' },
      { id: 'Ic-y5dSKKKQ', title: 'Can a $15 computer describe what it sees?', text: 'The model needed more memory than the Pi has, so I made it run anyway.' },
    ],
  },
  {
    title: 'Other people’s work, taken apart',
    text: 'New research and builds, explained slowly.',
    videos: [
      { id: 'PEByl-zUozI', title: 'A $1 chip that draws faces', text: 'A diffusion transformer about 4,000 times smaller than Flux.' },
      { id: '958D9SQ5pQU', title: 'TARS from Interstellar, on a $5 chip', text: 'The walk turns out to be three lines of trigonometry.' },
      { id: 'TW7foZmo1pk', title: 'A chip that writes its own code', text: 'Text it a sentence and follow the message there and back.' },
      { id: 'oOp48tKfqQQ', title: 'A 15B AI on a phone in 3 GB', text: 'How a model bigger than the memory still fits.' },
    ],
  },
]
