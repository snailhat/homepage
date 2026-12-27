/// <reference types="vitest/globals" />

import { projects } from './projects';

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
});
