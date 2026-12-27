import { Box } from '@mui/material';
import { ProjectCard } from '../components/ProjectCard';
import { projects } from '../data/projects';

export default function Home() {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
        gap: 3,
        width: '100%',
        px: 2,
        py: 2,
      }}
    >
      {projects.map((project) => (
        <Box key={project.name} sx={{ width: '100%', minWidth: 0 }}>
          <ProjectCard project={project} />
        </Box>
      ))}
    </Box>
  );
}
