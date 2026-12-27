export type Project = {
  name: string;
  description: string;
  repo: string;
  site?: string;
};

export const projects: Project[] = [
  {
    name: 'hate-highlighter',
    description: 'Browser extension and website highlighting and explaining hate speech.',
    repo: 'https://github.com/snailhat/hate-highlighter',
    site: 'https://hate-highlighter.snailhat.com',
  },
  {
    name: 'diving',
    description: 'Firebase-hosted app.',
    repo: 'https://github.com/snailhat/diving',
  },
  {
    name: 'movies',
    description: 'snailhat project.',
    repo: 'https://github.com/snailhat/movies',
    site: 'https://movies.snailhat.com',
  },
  {
    name: 'drum-app',
    description: 'A drum machine web app.',
    repo: 'https://github.com/snailhat/drum-app',
    site: 'https://drums.snailhat.com/',
  },
];
