import { createTheme, alpha } from '@mui/material/styles';

// --- PALETTE DEFINITION ---
// Sourced directly from your screenshots and classic Firebase brand guidelines.
const palette = {
  // The iconic "Firebase Blue" used for primary actions and the top bar
  primary: {
    main: '#039BE5', // Light Blue 600 - The classic console blue
    light: '#63CCFF',
    dark: '#0277BD',
    contrastText: '#FFFFFF',
  },
  // The "Firebase Amber" used for headers, branding, and warnings
  secondary: {
    main: '#FFCA28', // Amber 400
    light: '#FFE082',
    dark: '#FF8F00',
    contrastText: '#37474F', // Dark text on yellow for readability
  },
  // The "Console Navy" - Used for high contrast text and sidebars
  text: {
    primary: '#263238', // Blue Grey 900
    secondary: '#546E7A', // Blue Grey 600
    disabled: '#90A4AE',
  },
  // Distinct "App" background vs "Card" background
  background: {
    default: '#ECEFF1', // Blue Grey 50 - The classic app background
    paper: '#FFFFFF',
  },
  // Functional colors
  error: {
    main: '#D32F2F', // Classic Material Red
  },
  warning: {
    main: '#FFA000', // Darker Amber
  },
  success: {
    main: '#2E7D32', // Classic Green
  },
  info: {
    main: '#0288D1',
  },
  divider: '#CFD8DC', // Blue Grey 100
};

// --- THEME CREATION ---
const geminiProTheme = createTheme({
  palette: palette,
  
  // Classic Material Roboto, but with tighter letter spacing for data density
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 300, color: palette.text.primary },
    h2: { fontWeight: 400, color: palette.text.primary },
    h3: { fontWeight: 400, color: palette.text.primary },
    h4: { fontWeight: 500, letterSpacing: 0.25, color: palette.text.primary }, // Card Titles
    h5: { fontWeight: 500, color: palette.text.primary },
    h6: { fontWeight: 500, fontSize: '1.125rem', color: palette.text.primary },
    button: {
      fontWeight: 500,
      textTransform: 'none', // Breaking the all-caps default for a cleaner look
      letterSpacing: 0.5,
    },
    body1: { fontSize: '0.925rem', color: palette.text.primary }, // Slightly smaller for density
    body2: { fontSize: '0.85rem', color: palette.text.secondary },
  },

  shape: {
    borderRadius: 4, // Tighter corners (classic Material), not the big rounded M3
  },

  mixins: {
    toolbar: {
      minHeight: 56, // Compact toolbar height
      '@media (min-width:0px) and (orientation: landscape)': { minHeight: 48 },
      '@media (min-width:600px)': { minHeight: 64 },
    },
  },

  // --- COMPONENT OVERRIDES ---
  components: {
    // 1. APP BAR (The Blue Header)
    // Matches Screenshot 2 (Top Blue Bar)
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: palette.primary.main,
          boxShadow: '0px 2px 4px -1px rgba(0,0,0,0.2)', // Sharper shadow
          color: '#fff',
        },
      },
    },

    // 2. BUTTONS
    // Matches Screenshot 3 ("Send your first message" & "Add Target")
    MuiButton: {
      defaultProps: {
        disableElevation: true, // Flat design preference
        variant: 'contained',
      },
      styleOverrides: {
        root: {
          borderRadius: '2px', // Very square buttons (Classic Firebase)
          padding: '8px 22px',
          fontSize: '0.875rem',
          transition: 'all 0.2s',
          '&:hover': {
            transform: 'translateY(-1px)', // Subtle lift
          },
        },
        containedPrimary: {
          backgroundColor: palette.primary.main,
          '&:hover': {
            backgroundColor: palette.primary.dark,
            boxShadow: '0px 2px 4px rgba(0,0,0,0.2)', // Add shadow only on hover
          },
        },
        containedSecondary: {
          // The "Sign Up" or "Action" buttons often seen on the Amber background
          fontWeight: 700,
        },
        outlined: {
          borderWidth: '1px',
          borderColor: palette.divider,
          color: palette.text.secondary,
          backgroundColor: '#fff',
          '&:hover': {
            backgroundColor: '#F5F5F5',
            borderColor: palette.text.secondary,
          },
        },
      },
    },

    // 3. CARDS
    // Matches Screenshot 3 (The big white card container)
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0px 1px 3px 0px rgba(0, 0, 0, 0.12), 0px 1px 1px 0px rgba(0, 0, 0, 0.14)', // Low profile shadow
          border: '1px solid #E0E0E0', // Subtle border
          borderRadius: '3px',
        },
      },
    },
    MuiCardHeader: {
      styleOverrides: {
        title: {
          fontSize: '1.1rem',
          fontWeight: 500,
        },
        subheader: {
          fontSize: '0.85rem',
        },
      },
    },

    // 4. TEXT FIELDS / INPUTS
    // Matches Screenshot 3 (Clean, single line inputs)
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
        size: 'small',
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: '2px',
          backgroundColor: '#FAFAFA', // Very light grey bg for inputs
          '& fieldset': {
            borderColor: '#CFD8DC', // Blue Grey 100
          },
          '&:hover fieldset': {
            borderColor: '#B0BEC5',
          },
          '&.Mui-focused fieldset': {
            borderColor: palette.primary.main, // Sharp blue focus
            borderWidth: '2px',
          },
        },

      },
    },

    // 5. CHIPS
    // Matches Screenshot 2 (The "Matches Android", "Matches Korea" tags)
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: '4px', // Rectangular chips
          backgroundColor: '#ECEFF1', // Light grey background
          color: palette.text.secondary,
          height: '24px',
          fontWeight: 500,
          border: '1px solid #CFD8DC',
        },
        label: {
          paddingLeft: 8,
          paddingRight: 8,
          fontSize: '0.75rem',
        },
        // If we want the "Active" filter look from the screenshot
        filledPrimary: {
          backgroundColor: alpha(palette.primary.main, 0.1),
          color: palette.primary.dark,
          border: `1px solid ${alpha(palette.primary.main, 0.3)}`,
        },
      },
    },

    // 6. TABLES / DATA GRID
    // Matches Screenshot 2 (The data list style)
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: '1px solid #ECEFF1',
          padding: '12px 16px',
          color: palette.text.secondary,
        },
        head: {
          backgroundColor: '#FAFAFA',
          color: palette.text.primary,
          fontWeight: 600,
          textTransform: 'uppercase',
          fontSize: '0.75rem',
        },
      },
    },

    // 7. SIDEBAR / DRAWER
    // Matches Screenshot 2 (The left sidebar)
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: '#FFFFFF',
          borderRight: '1px solid #CFD8DC',
          color: palette.text.secondary,
        },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: '0 20px 20px 0', // That classic Google sidebar rounded-right selection
          marginRight: '8px',
          '&.Mui-selected': {
            backgroundColor: alpha(palette.primary.main, 0.12),
            color: palette.primary.main,
            '&:hover': {
              backgroundColor: alpha(palette.primary.main, 0.18),
            },
            '& .MuiListItemIcon-root': {
              color: palette.primary.main,
            },
          },
        },
      },
    },

    // 8. TABS
    // Classic flat tabs
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          minWidth: 72,
          fontWeight: 500,
          marginRight: 20,
          fontSize: '0.9rem',
          '&.Mui-selected': {
            color: palette.primary.main,
          },
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        indicator: {
          height: 3, // Thicker indicator
          borderTopLeftRadius: 3,
          borderTopRightRadius: 3,
        },
      },
    },

    // 9. AVATAR / ICONS
    // Matches Screenshot 1 (White circles with icons)
    MuiAvatar: {
      styleOverrides: {
        colorDefault: {
          backgroundColor: '#FFFFFF',
          color: palette.text.primary,
          boxShadow: '0px 2px 4px rgba(0,0,0,0.1)',
        },
      },
    },
    
    // 10. ALERTS
    MuiAlert: {
      styleOverrides: {
        standardInfo: {
            backgroundColor: '#E1F5FE', // Very light blue
            color: '#01579B',
        },
        standardWarning: {
            backgroundColor: '#FFF8E1', // Very light amber
            color: '#FF6F00',
        }
      }
    },
    
    // 11. TOOLTIP
    MuiTooltip: {
        styleOverrides: {
            tooltip: {
                backgroundColor: palette.text.primary, // Dark Navy
                fontSize: '0.8rem'
            }
        }
    }
  },
});

export default geminiProTheme;