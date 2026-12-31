import type { Item } from './course'

// Robots, tiny AI, and the book beside the architect's path. Written by hand: chapters come from the
// contents pages of each course or book, checked on 31 December 2026. Ids are what progress.json uses.
export interface Part { id: string; name: string; items: Item[] }
export interface Track { name: string; by: string; text: string; link: string; parts: Part[] }

/** Numbered lessons: chapters('rc', ['A', 'B']) gives rc1 and rc2. A title can carry a line of text. */
const chapters = (id: string, list: (string | [string, string])[]): Item[] =>
  list.map((x, i) => (typeof x === 'string' ? { id: `${id}${i + 1}`, title: x } : { id: `${id}${i + 1}`, title: x[0], text: x[1] }))

export const ROBOTS: Track[] = [
  {
    name: 'The Robotics Course', by: 'Hugging Face', link: 'https://huggingface.co/learn/robotics-course',
    text: 'The way in. Classical robotics comes first, so I know what learning is replacing and where it still loses.',
    parts: [
      { id: 'rc', name: 'Classical robotics', items: chapters('rc', ['Introduction to classical robotics', 'Types of robot motion', 'Robot kinematics', 'Control systems and their limits', 'From classical to learned']) },
      { id: 'rl', name: 'First steps in robot learning', items: chapters('rl', ['Getting started with LeRobot', 'Introduction to robot learning', 'What’s in the LeRobot library', 'How a robot dataset is stored', 'Batching and streaming a dataset']) },
    ],
  },
  {
    name: 'Robot Learning: A Tutorial', by: 'University of Oxford and Hugging Face', link: 'https://huggingface.co/spaces/lerobot/robot-learning-tutorial',
    text: 'The deeper read, from trial and error to one model that follows instructions on many robots.',
    parts: [
      { id: 'rt-rl', name: 'Learning by trying', items: chapters('rtr', ['A short introduction to reinforcement learning', 'Reinforcement learning on real robots', 'Where simulators and rewards fall short']) },
      { id: 'rt-il', name: 'Learning by watching', items: chapters('rti', ['Generative models: VAEs, diffusion and flow matching', 'Action chunking with transformers', 'Diffusion policy', 'Running a policy fast enough']) },
      { id: 'rt-vla', name: 'One model, many robots', items: chapters('rtg', ['Vision-language-action models', 'Using π₀', 'Using SmolVLA']) },
    ],
  },
  {
    name: 'LeRobot', by: 'Hugging Face', link: 'https://huggingface.co/docs/lerobot',
    text: 'The open-source library behind both. All of this can be done in simulation, with no robot in the room.',
    parts: [
      { id: 'le', name: 'Hands on', items: chapters('le', ['Train a policy on a public dataset', 'Train with reinforcement learning in simulation', 'Score a policy on a standard benchmark']) },
    ],
  },
  {
    name: 'ROS 2', by: 'Open Robotics', link: 'https://docs.ros.org/en/jazzy/Tutorials.html',
    text: 'The plumbing most working robots run on, and something none of the courses above teach.',
    parts: [
      { id: 'ro', name: 'The plumbing', items: chapters('ro', ['Nodes, topics and services', 'Drive a robot around a map with Nav2', 'Move an arm without hitting things with MoveIt 2']) },
    ],
  },
  {
    name: 'MuJoCo Playground', by: 'Google DeepMind', link: 'https://playground.mujoco.org/',
    text: 'Fast simulated robots, built for policies that have to survive leaving the simulator.',
    parts: [
      { id: 'mj', name: 'Simulation to reality', items: chapters('mj', ['Balance a cartpole', 'Teach a robot to walk', 'Shake the simulator until only a sturdy policy survives']) },
    ],
  },
  {
    name: 'Physical AI', by: 'Machine Learning Systems, Volume IV', link: 'https://mlsysbook.ai/vol4/',
    text: 'Where robots and tiny AI meet. The book is still being written, so I’m reading it as it grows.',
    parts: [
      { id: 'pa', name: 'The book', items: chapters('pa', ['The machine anatomy', 'Teaching the machine', 'Running the machine', 'Governing the machine']) },
    ],
  },
]

export const ROBOT_BUILDS: Item[] = [
  { id: 'rb1', title: 'An arm you can play with', text: 'The arm at the top of this page came with the page. This one will be mine: six joints, in the browser, with every equation worked out by hand.', boss: true },
  { id: 'rb2', title: 'The race car: written against learned', text: 'My team raced a car we’d programmed. Next I train one that only watched it drive, then put both on a track neither has seen.', boss: true },
  { id: 'rb3', title: 'A robot arm run by a $5 chip', text: 'Take a policy trained in LeRobot and shrink it until an ESP32-S3 can steer a simulated arm with it.', boss: true },
  { id: 'rb4', title: 'One real chore', text: 'Build an SO-101, a small open-source arm, and teach it to tidy one thing off my desk.', boss: true },
]

export const EDGE: Track[] = [
  {
    name: 'Introduction to Machine Learning Systems', by: 'Vijay Janapa Reddi, Harvard. Volume I', link: 'https://mlsysbook.ai/vol1/',
    text: 'The theory under everything else here: where the time, memory and energy go when a model runs.',
    parts: [
      { id: 'ma', name: 'Foundations', items: chapters('ma', ['System paradigms', 'The ML lifecycle', 'Data engineering']) },
      { id: 'mb', name: 'Development', items: chapters('mb', ['Neural computation', 'Network architectures', 'ML frameworks', 'Model training']) },
      { id: 'mc', name: 'Optimization', items: chapters('mc', ['Data selection', 'Model compression', 'Hardware acceleration', 'Benchmarking']) },
      { id: 'md', name: 'Deployment', items: chapters('md', ['Model serving', 'ML operations', 'Responsible engineering']) },
    ],
  },
  {
    name: 'TinyML Made Easy', by: 'Marcelo Rovai. On an ESP32-S3', link: 'https://mjrovai.github.io/TinyML_Made_Easy_XIAO_ESP32S3_ebook/',
    text: 'The smallest computer here, and the same chip my videos run on.',
    parts: [
      { id: 'te', name: 'Seeing, hearing, moving', items: chapters('te', ['Setup', 'Image classification', 'Object detection', 'Keyword spotting', 'Motion and anomaly detection']) },
      { id: 'tf', name: 'Preparing the signal', items: chapters('tf', ['Spectral features', 'Features for keyword spotting']) },
    ],
  },
  {
    name: 'Edge AI Engineering', by: 'Marcelo Rovai. On a Raspberry Pi', link: 'https://mjrovai.github.io/EdgeML_Made_Ease_ebook/',
    text: 'A step up in size: cameras, small language models, and models that switch real things on and off.',
    parts: [
      { id: 'pv', name: 'Seeing', items: chapters('pv', ['Setup', 'Image classification', 'My own image classifier', 'Object detection', 'My own object detector', 'Computer vision with YOLO', 'Counting objects', 'Image classification with ExecuTorch', 'Hardware acceleration', 'YOLO on mobile inference']) },
      { id: 'pl', name: 'Language', items: chapters('pl', ['Text generation with RNNs', 'Knowledge distillation', 'Small language models', 'Making them faster', 'Vision-language models', 'An audio and vision pipeline']) },
      { id: 'pp', name: 'Acting on the world', items: chapters('pp', ['Physical computing', 'Small models running a smart home', 'Beyond basic small models', 'LiteRT-LM', 'From Ollama to llama.cpp', 'Predicting several words at once']) },
    ],
  },
  {
    name: 'Generative AI at the Edge', by: 'Marcelo Rovai. On an Arduino UNO Q', link: 'https://mjrovai.github.io/genai-uno-q/',
    text: 'One board with two halves: Linux to run a language model, and a microcontroller to act on what it says.',
    parts: [
      { id: 'uq', name: 'Generative AI', items: chapters('uq', ['Set up the UNO Q', 'Generative AI on the board', 'Pictures and words together', 'Meeting the real world', 'Agents', 'Answering from my own documents']) },
      { id: 'uv', name: 'Seeing', items: chapters('uv', ['Image classification', 'Object detection']) },
    ],
  },
  {
    name: 'TinyTorch', by: 'Machine Learning Systems', link: 'https://mlsysbook.ai/tinytorch/',
    text: 'Build a small PyTorch from nothing in twenty modules, so none of it is magic.',
    parts: [
      { id: 'tt', name: 'Four tiers', items: chapters('tt', [['Foundation', 'Tensors, autograd and a training loop.'], ['Architecture', 'Convolutions, attention and a transformer.'], ['Optimization', 'Profiling, quantization and compression.'], ['Torch Olympics', 'The capstone.']]) },
    ],
  },
]

export const EDGE_BUILDS: Item[] = [
  { id: 'eb1', title: 'Buji gets a body', text: 'A tiny screen on my desk that shows what the cat on this site is doing right now, and looks up when it hears its name.', boss: true },
  { id: 'eb2', title: 'One model, three computers', text: 'The same vision model on an ESP32-S3, a Raspberry Pi and an UNO Q, with speed, memory, energy and mistakes side by side.', boss: true },
  { id: 'eb3', title: 'My own paper, on a chip', text: 'I shrink networks to 2 bits in research. This will be one of them running on a $5 chip, against its 8-bit twin.', boss: true },
  { id: 'eb4', title: 'A sensor that learns what normal sounds like', text: 'Stick it to a fan. It learns the healthy hum on the device itself, and speaks up when that changes.', boss: true },
]

export const SCALING: Track[] = [
  {
    name: 'Scaling Machine Learning Systems', by: 'Vijay Janapa Reddi, Harvard. Volume II, preview', link: 'https://mlsysbook.ai/vol2/',
    text: 'Volume I is about one machine, so it sits with tiny AI. This one is about thousands.',
    parts: [
      { id: 'sa', name: 'The fleet', items: chapters('sa', ['Compute infrastructure', 'Network fabrics', 'Data storage']) },
      { id: 'sb', name: 'Distributed ML', items: chapters('sb', ['Collective communication', 'Distributed training', 'Fault tolerance', 'Fleet orchestration']) },
      { id: 'sc', name: 'The fleet in production', items: chapters('sc', ['Fleet efficiency', 'Serving at scale', 'Edge intelligence', 'ML operations at scale']) },
      { id: 'sd', name: 'The responsible fleet', items: chapters('sd', ['Security and privacy', 'Robust AI', 'Sustainable AI', 'Responsible AI']) },
    ],
  },
]

export const lessons = (tracks: Track[]) => tracks.flatMap((t) => t.parts.flatMap((p) => p.items))
export const ALL_ROBOTS = [...lessons(ROBOTS), ...ROBOT_BUILDS]
export const ALL_EDGE = [...lessons(EDGE), ...EDGE_BUILDS]
