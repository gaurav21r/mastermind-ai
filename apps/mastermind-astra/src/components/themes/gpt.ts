import { createTheme } from '@mui/material/styles';

// classicFirebaseColors.ts
export const C = {
  firebaseBlue: '#039BE5',      // main brand
  firebaseYellow: '#F9AB00',
  firebaseOrange: '#F57C00',
  firebaseRed: '#E53935',
  firebaseGreen: '#43A047',

  googleGray900: '#202124',
  googleGray800: '#3C4043',
  googleGray700: '#5F6368',
  googleGray600: '#80868B',
  googleGray300: '#DADCE0',
  googleGray200: '#E8EAED',
  googleGray100: '#F1F3F4',

  white: '#FFFFFF',
};

/**
 * CLASSIC FIREBASE THEME
 * MUI v5+
 */
export const gptTheme = createTheme({
  // ---------------------------------------------------------------------------
  // PALETTE
  // ---------------------------------------------------------------------------
  palette: {
    mode: 'light',

    primary: {
      main: C.firebaseBlue,
      light: '#4FC3F7',
      dark: '#0277BD',
      contrastText: C.white,
    },

    secondary: {
      main: C.firebaseYellow,
      light: '#FFD54F',
      dark: '#F57F17',
      contrastText: C.googleGray900,
    },

    error: {
      main: C.firebaseRed,
    },

    warning: {
      main: C.firebaseOrange,
    },

    success: {
      main: C.firebaseGreen,
    },

    info: {
      main: '#1E88E5',
    },

    background: {
      default: C.googleGray100,
      paper: C.white,
    },

    text: {
      primary: C.googleGray900,
      secondary: C.googleGray700,
      disabled: C.googleGray600,
    },

    divider: C.googleGray300,

    action: {
      hover: C.googleGray200,
      selected: '#E3F2FD',
      disabled: C.googleGray300,
      disabledBackground: C.googleGray200,
      focus: '#BBDEFB',
    },
  },

  // ---------------------------------------------------------------------------
  // TYPOGRAPHY (Very Google / Firebase)
  // ---------------------------------------------------------------------------
  typography: {
    fontFamily: `"Roboto", "Helvetica", "Arial", sans-serif`,

    h1: { fontSize: 32, fontWeight: 500 },
    h2: { fontSize: 28, fontWeight: 500 },
    h3: { fontSize: 24, fontWeight: 500 },
    h4: { fontSize: 20, fontWeight: 500 },
    h5: { fontSize: 18, fontWeight: 500 },
    h6: { fontSize: 16, fontWeight: 500 },

    subtitle1: { fontSize: 14, fontWeight: 500 },
    subtitle2: { fontSize: 13, fontWeight: 500 },

    body1: { fontSize: 14 },
    body2: { fontSize: 13 },

    button: {
      fontSize: 13,
      fontWeight: 500,
      textTransform: 'none',
    },

    caption: {
      fontSize: 12,
      color: C.googleGray700,
    },
  },

  // ---------------------------------------------------------------------------
  // SHAPE (Flat & Sharp)
  // ---------------------------------------------------------------------------
  shape: {
    borderRadius: 4,
  },

  // ---------------------------------------------------------------------------
  // SHADOWS (Hard Material Elevation)
  // ---------------------------------------------------------------------------
  shadows: [
    'none',
    '0px 1px 2px rgba(60,64,67,0.3)',
    '0px 1px 3px rgba(60,64,67,0.3)',
    '0px 2px 4px rgba(60,64,67,0.3)',
    '0px 2px 6px rgba(60,64,67,0.3)',
    '0px 3px 8px rgba(60,64,67,0.3)',
    ...Array(19).fill('0px 4px 10px rgba(60,64,67,0.3)'),
  ] as any,

  // ---------------------------------------------------------------------------
  // COMPONENT OVERRIDES
  // ---------------------------------------------------------------------------
  components: {
    // -------------------------------------------------------------------------
    // BUTTON
    // -------------------------------------------------------------------------
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 4,
          padding: '6px 16px',
        },
        containedPrimary: {
          backgroundColor: C.firebaseBlue,
          '&:hover': {
            backgroundColor: '#0288D1',
          },
        },
      },
    },

    // -------------------------------------------------------------------------
    // TEXT FIELD
    // -------------------------------------------------------------------------
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
        size: 'small',
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          backgroundColor: C.white,
        },
        notchedOutline: {
          borderColor: C.googleGray300,
        },
      },
    },

    // -------------------------------------------------------------------------
    // TABLES (Firebase Console VIBES)
    // -------------------------------------------------------------------------
    MuiTable: {
      styleOverrides: {
        root: {
          borderCollapse: 'separate',
        },
      },
    },

    MuiTableHead: {
      styleOverrides: {
        root: {
          backgroundColor: C.googleGray100,
        },
      },
    },

    MuiTableCell: {
      styleOverrides: {
        root: {
          fontSize: 13,
          borderBottom: `1px solid ${C.googleGray300}`,
        },
        head: {
          fontWeight: 500,
          color: C.googleGray700,
        },
      },
    },

    // -------------------------------------------------------------------------
    // PAPER / CARDS
    // -------------------------------------------------------------------------
    MuiPaper: {
      defaultProps: {
        elevation: 1,
      },
      styleOverrides: {
        root: {
          border: `1px solid ${C.googleGray300}`,
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 4,
        },
      },
    },

    // -------------------------------------------------------------------------
    // APP BAR
    // -------------------------------------------------------------------------
    MuiAppBar: {
      defaultProps: {
        elevation: 1,
        color: 'default',
      },
      styleOverrides: {
        root: {
          backgroundColor: C.white,
          color: C.googleGray900,
          borderBottom: `1px solid ${C.googleGray300}`,
        },
      },
    },

    // -------------------------------------------------------------------------
    // TABS
    // -------------------------------------------------------------------------
    MuiTabs: {
      styleOverrides: {
        indicator: {
          height: 3,
          backgroundColor: C.firebaseBlue,
        },
      },
    },

    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 500,
        },
      },
    },

    // -------------------------------------------------------------------------
    // DIALOG
    // -------------------------------------------------------------------------
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 4,
          border: `1px solid ${C.googleGray300}`,
        },
      },
    },

    // -------------------------------------------------------------------------
    // TOOLTIP
    // -------------------------------------------------------------------------
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: C.googleGray900,
          fontSize: 12,
        },
      },
    },

    // -------------------------------------------------------------------------
    // CHECKBOX / RADIO
    // -------------------------------------------------------------------------
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: C.googleGray700,
        },
      },
    },

    MuiRadio: {
      styleOverrides: {
        root: {
          color: C.googleGray700,
        },
      },
    },
  },
});
