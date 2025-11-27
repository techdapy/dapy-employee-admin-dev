import { defaultTheme } from 'react-admin';
import { createTheme } from '@mui/material/styles';

export const AdminTheme = createTheme({
  ...defaultTheme,
//   palette: {
//     mode: 'light', // or 'dark'
//     primary: {
//       main: '#1976d2', // blue
//     },
//     secondary: {
//       main: '#ff9800', // orange
//     },
//     background: {
//       default: '#f5f7fa',
//       paper: '#ffffff',
//     },
//   },
//   typography: {
//     fontFamily: `'Inter', 'Roboto', sans-serif`,
//     h6: {
//       fontWeight: 700,
//     },
//     button: {
//       textTransform: 'none',
//     },
//   },
//   components: {
//     MuiButton: {
//       styleOverrides: {
//         root: {
//           borderRadius: 12,
//         },
//       },
//     },
//     MuiCard: {
//       styleOverrides: {
//         root: {
//           borderRadius: 16,
//           boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
//         },
//       },
//     },
//   },
components: {
    MuiCssBaseline: {
      styleOverrides: `
        body {
          background-color: #f0f2f5;
        }

        /* React Admin content area */
        .RaLayout-content {
          background-color: #F9F9FB !important;
          padding-right: 30px !important;
          padding-left: 30px !important;
          min-height: 100vh;
          border-top-left-radius: 24px;
        }

        /* Transparent list background */
        .RaList-content {
          background-color: transparent !important;
          box-shadow: none !important;
          border: none !important;
        }

        /* Optional: transparent Card wrapping Datagrid */
        .RaDatagrid-root {
          background-color: transparent !important;
        }

       /* Sidebar wrapper */
        .RaSidebar-root {
          background-color: transparent !important;
        }

        /* The actual sidebar surface (Drawer) */
        .MuiDrawer-paper {
          background-color: #ffffff !important; /* Dark slate gray */
          color: #1f2937 !important;
          border-right: none !important;
        }

        /* Menu links */
        .RaMenuItemLink-root {
          color: #e5e7eb !important;
        }

        .RaMenuItemLink-root:hover {
          background-color: rgba(255, 255, 255, 0.08) !important;
        }

        .RaMenuItemLink-active {
        //   background-color: #374151 !important;
          color: #2196f3 !important;
          font-weight: 600 !important;
        }
      `,
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#ffffff', // card background
          borderRadius: 16,
          boxShadow: '0 4px 16px rgba(0,0,0,0.05)',
          border: '1px solid rgba(0,0,0,0.05)',
          transition: 'all 0.3s ease-in-out',
          backdropFilter: 'blur(8px)', // gives a soft “glass” look
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
          },
        },
      },
    },
  },
});
