import { Box, Stack } from '@mui/material';
import { ProjectCard } from '../components/ProjectCard';
import { projects } from '../data/projects';

export default function Home() {
  return (
    <Stack direction="row" spacing={3} sx={{ flexWrap: 'wrap', justifyContent: 'center' }}>
      {projects.map((project) => (
        <Box key={project.name} sx={{ width: ['100%', '50%', '33.333%'] }}>
          <ProjectCard project={project} />
        </Box>
      ))}
    </Stack>
  );
}
