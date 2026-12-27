/// <reference types="vitest/globals" />

import { displayNameFromRepo, projects } from './projects';

describe('projects', () => {
  it('every project has a name, description, and parseable repo URL', () => {
    for (const project of projects) {
      expect(typeof project.name).toBe('string');
      expect(project.name.length).toBeGreaterThan(0);
      expect(typeof project.description).toBe('string');
      expect(project.description.length).toBeGreaterThan(0);
      expect(() => new URL(project.repo)).not.toThrow();
    }
  });

  it('hate-highlighter has its deployed site URL', () => {
    const hateHighlighter = projects.find((project) => project.name === 'hate-highlighter');
    expect(hateHighlighter?.site).toBe('https://hate-highlighter.snailhat.com');
  });

  it('movies has its deployed site URL', () => {
    const movies = projects.find((project) => project.name === 'movies');
    expect(movies?.site).toBe('https://movies.snailhat.com');
  });
});

describe('displayNameFromRepo', () => {
  it.each([
    ['https://github.com/snailhat/drum-app', 'Drum App'],
    ['https://github.com/snailhat/hate-highlighter', 'Hate Highlighter'],
    ['https://github.com/snailhat/diving', 'Diving'],
    ['https://github.com/snailhat/movies', 'Movies'],
  ])('derives %s from %s', (repo, expected) => {
    expect(displayNameFromRepo(repo)).toBe(expected);
  });
});
