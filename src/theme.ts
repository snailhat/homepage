import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: { main: '#1f2937' },
    secondary: { main: '#6b7280' },
    background: {
      default: '#f9fafb',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily:
      '"Inter", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: '#f9fafb' },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { textTransform: 'none', minWidth: 48, minHeight: 48, borderRadius: 6 },
      },
    },
  },
});

export type Theme = typeof theme;
