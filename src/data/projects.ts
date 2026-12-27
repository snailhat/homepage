export type Project = {
  name: string;
  description: string;
  repo: string;
  site?: string;
};

export const projects: Project[] = [
  {
    name: 'hate-highlighter',
    description:
      'Browser extension and companion website that highlights and explains hate speech as you browse the web.',
    repo: 'https://github.com/snailhat/hate-highlighter',
    site: 'https://hate-highlighter.snailhat.com',
  },
  {
    name: 'diving',
    description: 'Scuba diving app for logging your dives and discovering new places to go diving.',
    repo: 'https://github.com/snailhat/diving',
  },
  {
    name: 'movies',
    description: 'Collection of tools for answering questions about movies and TV shows.',
    repo: 'https://github.com/snailhat/movies',
  },
  {
    name: 'drums',
    description:
      'Drum practice app that generates random rhythm patterns as sheet music or flashcards.',
    repo: 'https://github.com/snailhat/drum-app',
    site: 'https://drums.snailhat.com',
  },
];
