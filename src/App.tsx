import { Box, Container, CssBaseline, Typography } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import Home from './pages/Home';
import { theme } from './theme';

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box component="main" sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Container sx={{ py: 4 }}>
          <Typography component="h1" variant="h4" sx={{ mb: 2, textAlign: 'center' }}>
            snailhat
          </Typography>
          <Typography variant="body2" sx={{ mb: 6, textAlign: 'center', color: 'text.secondary' }}>
            A directory of snailhat projects.
          </Typography>
          <Home />
        </Container>
      </Box>
    </ThemeProvider>
  );
}
