import { Button, Card, CardContent, CardHeader, Stack } from '@mui/material';
import type { Project } from '../data/projects';

function formatName(name: string): string {
  return name
    .replace(/-/g, ' ')
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card sx={{ minHeight: '360px', display: 'flex', flexDirection: 'column' }}>
      <CardHeader title={formatName(project.name)} subheader={project.description} />
      <CardContent sx={{ flexGrow: 1 }}>
        <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
          {project.site ? (
            <Button size="small" href={project.site} target="_blank" rel="noopener noreferrer">
              Site
            </Button>
          ) : null}
          <Button size="small" href={project.repo} target="_blank" rel="noopener noreferrer">
            Repo
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
