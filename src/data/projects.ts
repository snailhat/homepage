export type Project = {
  name: string;
  description: string;
  repo: string;
  site?: string;
};

export function displayNameFromRepo(repo: string): string {
  const name = repo.split('/').pop() ?? '';
  return name
    .split(/[-_]/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(' ');
}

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
    name: 'drums',
    description: 'snailhat project.',
    repo: 'https://github.com/snailhat/drum-app',
    site: 'https://drums.snailhat.com',
  },
];
