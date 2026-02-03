import { createTheme, ThemeOptions, alpha } from '@mui/material/styles';

// ============================================================================
// CLASSIC FIREBASE PALETTE (circa 2016-2019)
// ============================================================================

const firebasePalette = {
  // Primary: Firebase Amber/Orange
  amber: {
    50: '#FFF8E1',
    100: '#FFECB3',
    200: '#FFE082',
    300: '#FFD54F',
    400: '#FFCA28',
    500: '#FFC107', // Main amber
    600: '#FFB300',
    700: '#FFA000',
    800: '#FF8F00',
    900: '#FF6F00',
    A100: '#FFE57F',
    A200: '#FFD740',
    A400: '#FFC400',
    A700: '#FFAB00',
  },

  // Secondary: Firebase Blue (the iconic button color)
  firebaseBlue: {
    50: '#E3F2FD',
    100: '#BBDEFB',
    200: '#90CAF9',
    300: '#64B5F6',
    400: '#42A5F5',
    500: '#039BE5', // Classic Firebase action blue
    600: '#1E88E5',
    700: '#1976D2',
    800: '#1565C0',
    900: '#0D47A1',
    A100: '#82B1FF',
    A200: '#448AFF',
    A400: '#2979FF',
    A700: '#2962FF',
  },

  // Tertiary: Firebase Cyan/Teal (headers, accents)
  firebaseCyan: {
    50: '#E0F7FA',
    100: '#B2EBF2',
    200: '#80DEEA',
    300: '#4DD0E1',
    400: '#26C6DA',
    500: '#00BCD4',
    600: '#00ACC1',
    700: '#0097A7',
    800: '#00838F',
    900: '#006064',
  },

  // Firebase Navy (sidebar, dark elements)
  firebaseNavy: {
    50: '#E8EAF6',
    100: '#C5CAE9',
    200: '#9FA8DA',
    300: '#7986CB',
    400: '#5C6BC0',
    500: '#3F51B5',
    600: '#3949AB',
    700: '#303F9F',
    800: '#283593',
    900: '#1A237E',
  },

  // Grays (Material Design standard)
  gray: {
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#EEEEEE',
    300: '#E0E0E0',
    400: '#BDBDBD',
    500: '#9E9E9E',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
  },

  // Semantic Colors
  success: {
    light: '#81C784',
    main: '#4CAF50',
    dark: '#388E3C',
    contrastText: '#FFFFFF',
  },
  error: {
    light: '#E57373',
    main: '#F44336',
    dark: '#D32F2F',
    contrastText: '#FFFFFF',
  },
  warning: {
    light: '#FFB74D',
    main: '#FF9800',
    dark: '#F57C00',
    contrastText: 'rgba(0, 0, 0, 0.87)',
  },
  info: {
    light: '#64B5F6',
    main: '#2196F3',
    dark: '#1976D2',
    contrastText: '#FFFFFF',
  },
};

// ============================================================================
// TYPOGRAPHY CONFIGURATION
// ============================================================================

const typography = {
  fontFamily: [
    'Roboto',
    '"Google Sans"',
    '-apple-system',
    'BlinkMacSystemFont',
    '"Segoe UI"',
    '"Helvetica Neue"',
    'Arial',
    'sans-serif',
  ].join(','),
  
  fontWeightLight: 300,
  fontWeightRegular: 400,
  fontWeightMedium: 500,
  fontWeightBold: 700,

  h1: {
    fontFamily: '"Google Sans", Roboto, sans-serif',
    fontWeight: 400,
    fontSize: '2.5rem',
    lineHeight: 1.2,
    letterSpacing: '-0.01562em',
  },
  h2: {
    fontFamily: '"Google Sans", Roboto, sans-serif',
    fontWeight: 400,
    fontSize: '2rem',
    lineHeight: 1.3,
    letterSpacing: '-0.00833em',
  },
  h3: {
    fontFamily: '"Google Sans", Roboto, sans-serif',
    fontWeight: 400,
    fontSize: '1.75rem',
    lineHeight: 1.4,
    letterSpacing: '0em',
  },
  h4: {
    fontFamily: '"Google Sans", Roboto, sans-serif',
    fontWeight: 400,
    fontSize: '1.5rem',
    lineHeight: 1.4,
    letterSpacing: '0.00735em',
  },
  h5: {
    fontFamily: '"Google Sans", Roboto, sans-serif',
    fontWeight: 500,
    fontSize: '1.25rem',
    lineHeight: 1.5,
    letterSpacing: '0em',
  },
  h6: {
    fontFamily: '"Google Sans", Roboto, sans-serif',
    fontWeight: 500,
    fontSize: '1rem',
    lineHeight: 1.6,
    letterSpacing: '0.0075em',
  },
  subtitle1: {
    fontWeight: 400,
    fontSize: '1rem',
    lineHeight: 1.75,
    letterSpacing: '0.00938em',
  },
  subtitle2: {
    fontWeight: 500,
    fontSize: '0.875rem',
    lineHeight: 1.57,
    letterSpacing: '0.00714em',
  },
  body1: {
    fontWeight: 400,
    fontSize: '1rem',
    lineHeight: 1.5,
    letterSpacing: '0.00938em',
  },
  body2: {
    fontWeight: 400,
    fontSize: '0.875rem',
    lineHeight: 1.43,
    letterSpacing: '0.01071em',
  },
  button: {
    fontWeight: 500,
    fontSize: '0.875rem',
    lineHeight: 1.75,
    letterSpacing: '0.02857em',
    textTransform: 'uppercase' as const,
  },
  caption: {
    fontWeight: 400,
    fontSize: '0.75rem',
    lineHeight: 1.66,
    letterSpacing: '0.03333em',
  },
  overline: {
    fontWeight: 500,
    fontSize: '0.625rem',
    lineHeight: 2.66,
    letterSpacing: '0.08333em',
    textTransform: 'uppercase' as const,
  },
};

// ============================================================================
// SHAPE CONFIGURATION
// ============================================================================

const shape = {
  borderRadius: 4, // Classic Material Design 2 rounded corners
};

// ============================================================================
// SHADOWS (Material Design 2 style - no colored shadows)
// ============================================================================

const shadows = [
  'none',
  '0px 1px 3px 0px rgba(0,0,0,0.12), 0px 1px 2px 0px rgba(0,0,0,0.24)',
  '0px 1px 5px 0px rgba(0,0,0,0.12), 0px 2px 2px 0px rgba(0,0,0,0.14)',
  '0px 1px 8px 0px rgba(0,0,0,0.12), 0px 3px 4px 0px rgba(0,0,0,0.14)',
  '0px 2px 4px -1px rgba(0,0,0,0.12), 0px 4px 5px 0px rgba(0,0,0,0.14)',
  '0px 3px 5px -1px rgba(0,0,0,0.12), 0px 5px 8px 0px rgba(0,0,0,0.14)',
  '0px 3px 5px -1px rgba(0,0,0,0.12), 0px 6px 10px 0px rgba(0,0,0,0.14)',
  '0px 4px 5px -2px rgba(0,0,0,0.12), 0px 7px 10px 1px rgba(0,0,0,0.14)',
  '0px 5px 5px -3px rgba(0,0,0,0.12), 0px 8px 10px 1px rgba(0,0,0,0.14)',
  '0px 5px 6px -3px rgba(0,0,0,0.12), 0px 9px 12px 1px rgba(0,0,0,0.14)',
  '0px 6px 6px -3px rgba(0,0,0,0.12), 0px 10px 14px 1px rgba(0,0,0,0.14)',
  '0px 6px 7px -4px rgba(0,0,0,0.12), 0px 11px 15px 1px rgba(0,0,0,0.14)',
  '0px 7px 8px -4px rgba(0,0,0,0.12), 0px 12px 17px 2px rgba(0,0,0,0.14)',
  '0px 7px 8px -4px rgba(0,0,0,0.12), 0px 13px 19px 2px rgba(0,0,0,0.14)',
  '0px 7px 9px -4px rgba(0,0,0,0.12), 0px 14px 21px 2px rgba(0,0,0,0.14)',
  '0px 8px 9px -5px rgba(0,0,0,0.12), 0px 15px 22px 2px rgba(0,0,0,0.14)',
  '0px 8px 10px -5px rgba(0,0,0,0.12), 0px 16px 24px 2px rgba(0,0,0,0.14)',
  '0px 8px 11px -5px rgba(0,0,0,0.12), 0px 17px 26px 2px rgba(0,0,0,0.14)',
  '0px 9px 11px -5px rgba(0,0,0,0.12), 0px 18px 28px 2px rgba(0,0,0,0.14)',
  '0px 9px 12px -6px rgba(0,0,0,0.12), 0px 19px 29px 2px rgba(0,0,0,0.14)',
  '0px 10px 13px -6px rgba(0,0,0,0.12), 0px 20px 31px 3px rgba(0,0,0,0.14)',
  '0px 10px 13px -6px rgba(0,0,0,0.12), 0px 21px 33px 3px rgba(0,0,0,0.14)',
  '0px 10px 14px -6px rgba(0,0,0,0.12), 0px 22px 35px 3px rgba(0,0,0,0.14)',
  '0px 11px 14px -7px rgba(0,0,0,0.12), 0px 23px 36px 3px rgba(0,0,0,0.14)',
  '0px 11px 15px -7px rgba(0,0,0,0.12), 0px 24px 38px 3px rgba(0,0,0,0.14)',
] as const;

// ============================================================================
// TRANSITIONS
// ============================================================================

const transitions = {
  easing: {
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    easeOut: 'cubic-bezier(0.0, 0, 0.2, 1)',
    easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
    sharp: 'cubic-bezier(0.4, 0, 0.6, 1)',
  },
  duration: {
    shortest: 150,
    shorter: 200,
    short: 250,
    standard: 300,
    complex: 375,
    enteringScreen: 225,
    leavingScreen: 195,
  },
};

// ============================================================================
// Z-INDEX
// ============================================================================

const zIndex = {
  mobileStepper: 1000,
  fab: 1050,
  speedDial: 1050,
  appBar: 1100,
  drawer: 1200,
  modal: 1300,
  snackbar: 1400,
  tooltip: 1500,
};

// ============================================================================
// BREAKPOINTS
// ============================================================================

const breakpoints = {
  values: {
    xs: 0,
    sm: 600,
    md: 960,
    lg: 1280,
    xl: 1920,
  },
};

// ============================================================================
// SPACING
// ============================================================================

const spacing = 8; // 8px base unit (Material Design standard)

// ============================================================================
// THEME OPTIONS
// ============================================================================

const firebaseThemeOptions: ThemeOptions = {
  palette: {
    mode: 'light',
    
    primary: {
      light: firebasePalette.amber[300],
      main: firebasePalette.amber[500],
      dark: firebasePalette.amber[700],
      contrastText: 'rgba(0, 0, 0, 0.87)',
    },
    
    secondary: {
      light: firebasePalette.firebaseBlue[300],
      main: firebasePalette.firebaseBlue[500],
      dark: firebasePalette.firebaseBlue[700],
      contrastText: '#FFFFFF',
    },
    
    error: firebasePalette.error,
    warning: firebasePalette.warning,
    info: firebasePalette.info,
    success: firebasePalette.success,
    
    grey: firebasePalette.gray,
    
    text: {
      primary: 'rgba(0, 0, 0, 0.87)',
      secondary: 'rgba(0, 0, 0, 0.6)',
      disabled: 'rgba(0, 0, 0, 0.38)',
    },
    
    divider: 'rgba(0, 0, 0, 0.12)',
    
    background: {
      paper: '#FFFFFF',
      default: firebasePalette.gray[100],
    },
    
    action: {
      active: 'rgba(0, 0, 0, 0.54)',
      hover: 'rgba(0, 0, 0, 0.04)',
      hoverOpacity: 0.04,
      selected: 'rgba(0, 0, 0, 0.08)',
      selectedOpacity: 0.08,
      disabled: 'rgba(0, 0, 0, 0.26)',
      disabledBackground: 'rgba(0, 0, 0, 0.12)',
      disabledOpacity: 0.38,
      focus: 'rgba(0, 0, 0, 0.12)',
      focusOpacity: 0.12,
      activatedOpacity: 0.12,
    },
  },
  
  typography,
  shape,
  shadows: shadows as any,
  transitions,
  zIndex,
  breakpoints,
  spacing,
  
  // ============================================================================
  // COMPONENT OVERRIDES
  // ============================================================================
  components: {
    // -------------------------------------------------------------------------
    // MuiCssBaseline
    // -------------------------------------------------------------------------
    MuiCssBaseline: {
      styleOverrides: {
        '*': {
          boxSizing: 'border-box',
        },
        html: {
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
        },
        body: {
          backgroundColor: firebasePalette.gray[100],
          color: 'rgba(0, 0, 0, 0.87)',
        },
        '::selection': {
          backgroundColor: alpha(firebasePalette.firebaseBlue[500], 0.3),
        },
        '::-webkit-scrollbar': {
          width: '8px',
          height: '8px',
        },
        '::-webkit-scrollbar-track': {
          background: firebasePalette.gray[200],
        },
        '::-webkit-scrollbar-thumb': {
          background: firebasePalette.gray[400],
          borderRadius: '4px',
        },
        '::-webkit-scrollbar-thumb:hover': {
          background: firebasePalette.gray[500],
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiAppBar
    // -------------------------------------------------------------------------
    MuiAppBar: {
      defaultProps: {
        elevation: 0,
        color: 'primary',
      },
      styleOverrides: {
        root: {
          backgroundImage: 'none', // No gradients - flat design
        },
        colorPrimary: {
          backgroundColor: firebasePalette.firebaseNavy[800],
          color: '#FFFFFF',
        },
        colorSecondary: {
          backgroundColor: firebasePalette.firebaseBlue[500],
          color: '#FFFFFF',
        },
        colorDefault: {
          backgroundColor: '#FFFFFF',
          color: 'rgba(0, 0, 0, 0.87)',
        },
        colorTransparent: {
          backgroundColor: 'transparent',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiToolbar
    // -------------------------------------------------------------------------
    MuiToolbar: {
      styleOverrides: {
        root: {
          minHeight: 56,
          '@media (min-width: 600px)': {
            minHeight: 64,
          },
        },
        dense: {
          minHeight: 48,
        },
        gutters: {
          paddingLeft: 16,
          paddingRight: 16,
          '@media (min-width: 600px)': {
            paddingLeft: 24,
            paddingRight: 24,
          },
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiButton
    // -------------------------------------------------------------------------
    MuiButton: {
      defaultProps: {
        disableElevation: false,
        disableRipple: false,
      },
      styleOverrides: {
        root: {
          borderRadius: 4,
          textTransform: 'uppercase',
          fontWeight: 500,
          fontSize: '0.875rem',
          letterSpacing: '0.02857em',
          padding: '6px 16px',
          minWidth: 64,
          transition: 'background-color 250ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1)',
        },
        contained: {
          boxShadow: shadows[2],
          '&:hover': {
            boxShadow: shadows[4],
          },
          '&:active': {
            boxShadow: shadows[8],
          },
          '&.Mui-disabled': {
            backgroundColor: firebasePalette.gray[300],
            color: firebasePalette.gray[500],
            boxShadow: 'none',
          },
        },
        containedPrimary: {
          backgroundColor: firebasePalette.firebaseBlue[500],
          color: '#FFFFFF',
          '&:hover': {
            backgroundColor: firebasePalette.firebaseBlue[600],
          },
          '&:active': {
            backgroundColor: firebasePalette.firebaseBlue[700],
          },
        },
        containedSecondary: {
          backgroundColor: firebasePalette.amber[500],
          color: 'rgba(0, 0, 0, 0.87)',
          '&:hover': {
            backgroundColor: firebasePalette.amber[600],
          },
          '&:active': {
            backgroundColor: firebasePalette.amber[700],
          },
        },
        containedSuccess: {
          backgroundColor: firebasePalette.success.main,
          color: '#FFFFFF',
          '&:hover': {
            backgroundColor: firebasePalette.success.dark,
          },
        },
        containedError: {
          backgroundColor: firebasePalette.error.main,
          color: '#FFFFFF',
          '&:hover': {
            backgroundColor: firebasePalette.error.dark,
          },
        },
        containedWarning: {
          backgroundColor: firebasePalette.warning.main,
          color: 'rgba(0, 0, 0, 0.87)',
          '&:hover': {
            backgroundColor: firebasePalette.warning.dark,
          },
        },
        containedInfo: {
          backgroundColor: firebasePalette.info.main,
          color: '#FFFFFF',
          '&:hover': {
            backgroundColor: firebasePalette.info.dark,
          },
        },
        outlined: {
          borderWidth: 1,
          '&:hover': {
            borderWidth: 1,
          },
        },
        outlinedPrimary: {
          borderColor: firebasePalette.firebaseBlue[500],
          color: firebasePalette.firebaseBlue[500],
          '&:hover': {
            backgroundColor: alpha(firebasePalette.firebaseBlue[500], 0.04),
            borderColor: firebasePalette.firebaseBlue[600],
          },
        },
        outlinedSecondary: {
          borderColor: firebasePalette.amber[500],
          color: firebasePalette.amber[700],
          '&:hover': {
            backgroundColor: alpha(firebasePalette.amber[500], 0.04),
            borderColor: firebasePalette.amber[600],
          },
        },
        text: {
          padding: '6px 8px',
        },
        textPrimary: {
          color: firebasePalette.firebaseBlue[500],
          '&:hover': {
            backgroundColor: alpha(firebasePalette.firebaseBlue[500], 0.04),
          },
        },
        textSecondary: {
          color: firebasePalette.amber[700],
          '&:hover': {
            backgroundColor: alpha(firebasePalette.amber[500], 0.04),
          },
        },
        sizeSmall: {
          padding: '4px 10px',
          fontSize: '0.8125rem',
        },
        sizeLarge: {
          padding: '8px 22px',
          fontSize: '0.9375rem',
        },
        startIcon: {
          marginRight: 8,
          marginLeft: -4,
        },
        endIcon: {
          marginLeft: 8,
          marginRight: -4,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiButtonGroup
    // -------------------------------------------------------------------------
    MuiButtonGroup: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          boxShadow: shadows[2],
        },
        contained: {
          boxShadow: shadows[2],
        },
        grouped: {
          minWidth: 40,
        },
        groupedContainedPrimary: {
          '&:not(:last-of-type)': {
            borderColor: firebasePalette.firebaseBlue[600],
          },
        },
        groupedContainedSecondary: {
          '&:not(:last-of-type)': {
            borderColor: firebasePalette.amber[600],
          },
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiFab
    // -------------------------------------------------------------------------
    MuiFab: {
      defaultProps: {
        color: 'secondary',
      },
      styleOverrides: {
        root: {
          boxShadow: shadows[6],
          '&:hover': {
            boxShadow: shadows[12],
          },
          '&:active': {
            boxShadow: shadows[12],
          },
        },
        primary: {
          backgroundColor: firebasePalette.firebaseBlue[500],
          color: '#FFFFFF',
          '&:hover': {
            backgroundColor: firebasePalette.firebaseBlue[600],
          },
        },
        secondary: {
          backgroundColor: firebasePalette.amber[500],
          color: 'rgba(0, 0, 0, 0.87)',
          '&:hover': {
            backgroundColor: firebasePalette.amber[600],
          },
        },
        extended: {
          borderRadius: 24,
          padding: '0 20px',
          height: 48,
        },
        sizeSmall: {
          width: 40,
          height: 40,
        },
        sizeMedium: {
          width: 56,
          height: 56,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiIconButton
    // -------------------------------------------------------------------------
    MuiIconButton: {
      styleOverrides: {
        root: {
          padding: 12,
          borderRadius: '50%',
          color: 'rgba(0, 0, 0, 0.54)',
          '&:hover': {
            backgroundColor: 'rgba(0, 0, 0, 0.04)',
          },
        },
        colorPrimary: {
          color: firebasePalette.firebaseBlue[500],
          '&:hover': {
            backgroundColor: alpha(firebasePalette.firebaseBlue[500], 0.04),
          },
        },
        colorSecondary: {
          color: firebasePalette.amber[700],
          '&:hover': {
            backgroundColor: alpha(firebasePalette.amber[500], 0.04),
          },
        },
        sizeSmall: {
          padding: 4,
        },
        sizeLarge: {
          padding: 16,
        },
        edgeStart: {
          marginLeft: -12,
        },
        edgeEnd: {
          marginRight: -12,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiToggleButton
    // -------------------------------------------------------------------------
    MuiToggleButton: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          textTransform: 'uppercase',
          fontWeight: 500,
          border: `1px solid ${firebasePalette.gray[300]}`,
          color: 'rgba(0, 0, 0, 0.54)',
          '&.Mui-selected': {
            backgroundColor: alpha(firebasePalette.firebaseBlue[500], 0.12),
            color: firebasePalette.firebaseBlue[500],
            '&:hover': {
              backgroundColor: alpha(firebasePalette.firebaseBlue[500], 0.2),
            },
          },
          '&:hover': {
            backgroundColor: 'rgba(0, 0, 0, 0.04)',
          },
        },
        sizeSmall: {
          padding: '4px 8px',
        },
        sizeLarge: {
          padding: '12px 16px',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiToggleButtonGroup
    // -------------------------------------------------------------------------
    MuiToggleButtonGroup: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          borderRadius: 4,
        },
        grouped: {
          '&:not(:first-of-type)': {
            borderLeft: `1px solid ${firebasePalette.gray[300]}`,
            marginLeft: 0,
          },
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiCard
    // -------------------------------------------------------------------------
    MuiCard: {
      defaultProps: {
        elevation: 1,
      },
      styleOverrides: {
        root: {
          borderRadius: 8,
          backgroundImage: 'none', // Flat design - no gradients
          overflow: 'hidden',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiCardHeader
    // -------------------------------------------------------------------------
    MuiCardHeader: {
      styleOverrides: {
        root: {
          padding: 16,
        },
        avatar: {
          marginRight: 16,
        },
        title: {
          fontSize: '1rem',
          fontWeight: 500,
        },
        subheader: {
          fontSize: '0.875rem',
          color: 'rgba(0, 0, 0, 0.6)',
        },
        action: {
          marginTop: 0,
          marginRight: 0,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiCardContent
    // -------------------------------------------------------------------------
    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: 16,
          '&:last-child': {
            paddingBottom: 24,
          },
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiCardActions
    // -------------------------------------------------------------------------
    MuiCardActions: {
      styleOverrides: {
        root: {
          padding: 8,
          justifyContent: 'flex-start',
        },
        spacing: {
          '& > :not(:first-of-type)': {
            marginLeft: 8,
          },
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiCardMedia
    // -------------------------------------------------------------------------
    MuiCardMedia: {
      styleOverrides: {
        root: {
          display: 'block',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiCardActionArea
    // -------------------------------------------------------------------------
    MuiCardActionArea: {
      styleOverrides: {
        root: {
          '&:hover': {
            backgroundColor: 'rgba(0, 0, 0, 0.04)',
          },
        },
        focusHighlight: {
          backgroundColor: 'rgba(0, 0, 0, 0.04)',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiPaper
    // -------------------------------------------------------------------------
    MuiPaper: {
      defaultProps: {
        elevation: 1,
      },
      styleOverrides: {
        root: {
          backgroundImage: 'none', // Flat design
          backgroundColor: '#FFFFFF',
        },
        rounded: {
          borderRadius: 4,
        },
        outlined: {
          borderColor: firebasePalette.gray[300],
        },
        elevation0: {
          boxShadow: 'none',
        },
        elevation1: {
          boxShadow: shadows[1],
        },
        elevation2: {
          boxShadow: shadows[2],
        },
        elevation3: {
          boxShadow: shadows[3],
        },
        elevation4: {
          boxShadow: shadows[4],
        },
        elevation8: {
          boxShadow: shadows[8],
        },
        elevation16: {
          boxShadow: shadows[16],
        },
        elevation24: {
          boxShadow: shadows[24],
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiTextField
    // -------------------------------------------------------------------------
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
        size: 'medium',
      },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: firebasePalette.gray[600],
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: firebasePalette.firebaseBlue[500],
              borderWidth: 2,
            },
          },
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiOutlinedInput
    // -------------------------------------------------------------------------
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: firebasePalette.gray[600],
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: firebasePalette.firebaseBlue[500],
            borderWidth: 2,
          },
          '&.Mui-error .MuiOutlinedInput-notchedOutline': {
            borderColor: firebasePalette.error.main,
          },
        },
        input: {
          padding: '16.5px 14px',
        },
        inputSizeSmall: {
          padding: '8.5px 14px',
        },
        notchedOutline: {
          borderColor: firebasePalette.gray[400],
        },
        multiline: {
          padding: 0,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiFilledInput
    // -------------------------------------------------------------------------
    MuiFilledInput: {
      styleOverrides: {
        root: {
          backgroundColor: firebasePalette.gray[100],
          borderTopLeftRadius: 4,
          borderTopRightRadius: 4,
          '&:hover': {
            backgroundColor: firebasePalette.gray[200],
          },
          '&.Mui-focused': {
            backgroundColor: firebasePalette.gray[100],
          },
          '&.Mui-disabled': {
            backgroundColor: firebasePalette.gray[50],
          },
          '&::before': {
            borderBottomColor: firebasePalette.gray[400],
          },
          '&:hover:not(.Mui-disabled)::before': {
            borderBottomColor: firebasePalette.gray[600],
          },
          '&::after': {
            borderBottomColor: firebasePalette.firebaseBlue[500],
          },
        },
        input: {
          padding: '25px 12px 8px',
        },
        inputSizeSmall: {
          padding: '21px 12px 4px',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiInput
    // -------------------------------------------------------------------------
    MuiInput: {
      styleOverrides: {
        root: {
          '&::before': {
            borderBottomColor: firebasePalette.gray[400],
          },
          '&:hover:not(.Mui-disabled)::before': {
            borderBottomColor: firebasePalette.gray[600],
            borderBottomWidth: 1,
          },
          '&::after': {
            borderBottomColor: firebasePalette.firebaseBlue[500],
          },
        },
        input: {
          padding: '4px 0 5px',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiInputLabel
    // -------------------------------------------------------------------------
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: 'rgba(0, 0, 0, 0.6)',
          '&.Mui-focused': {
            color: firebasePalette.firebaseBlue[500],
          },
          '&.Mui-error': {
            color: firebasePalette.error.main,
          },
        },
        outlined: {
          '&.MuiInputLabel-shrink': {
            transform: 'translate(14px, -9px) scale(0.75)',
          },
        },
        filled: {
          '&.MuiInputLabel-shrink': {
            transform: 'translate(12px, 7px) scale(0.75)',
          },
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiFormHelperText
    // -------------------------------------------------------------------------
    MuiFormHelperText: {
      styleOverrides: {
        root: {
          marginTop: 3,
          marginLeft: 14,
          marginRight: 14,
          fontSize: '0.75rem',
          '&.Mui-error': {
            color: firebasePalette.error.main,
          },
        },
        contained: {
          marginLeft: 14,
          marginRight: 14,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiFormLabel
    // -------------------------------------------------------------------------
    MuiFormLabel: {
      styleOverrides: {
        root: {
          color: 'rgba(0, 0, 0, 0.6)',
          '&.Mui-focused': {
            color: firebasePalette.firebaseBlue[500],
          },
          '&.Mui-error': {
            color: firebasePalette.error.main,
          },
        },
        asterisk: {
          color: firebasePalette.error.main,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiFormControl
    // -------------------------------------------------------------------------
    MuiFormControl: {
      styleOverrides: {
        root: {
          marginBottom: 0,
        },
        marginNormal: {
          marginTop: 16,
          marginBottom: 8,
        },
        marginDense: {
          marginTop: 8,
          marginBottom: 4,
        },
        fullWidth: {
          width: '100%',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiFormControlLabel
    // -------------------------------------------------------------------------
    MuiFormControlLabel: {
      styleOverrides: {
        root: {
          marginLeft: -11,
          marginRight: 16,
        },
        label: {
          fontSize: '0.875rem',
          '&.Mui-disabled': {
            color: 'rgba(0, 0, 0, 0.38)',
          },
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiFormGroup
    // -------------------------------------------------------------------------
    MuiFormGroup: {
      styleOverrides: {
        root: {
          '&.MuiFormGroup-row': {
            flexDirection: 'row',
          },
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiSelect
    // -------------------------------------------------------------------------
    MuiSelect: {
      defaultProps: {
        variant: 'outlined',
      },
      styleOverrides: {
        select: {
          '&:focus': {
            backgroundColor: 'transparent',
          },
        },
        icon: {
          color: 'rgba(0, 0, 0, 0.54)',
          right: 8,
        },
        iconOpen: {
          transform: 'rotate(180deg)',
        },
        outlined: {
          paddingRight: 32,
        },
        filled: {
          paddingRight: 32,
        },
        standard: {
          paddingRight: 24,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiInputAdornment
    // -------------------------------------------------------------------------
    MuiInputAdornment: {
      styleOverrides: {
        root: {
          color: 'rgba(0, 0, 0, 0.54)',
        },
        positionStart: {
          marginRight: 8,
        },
        positionEnd: {
          marginLeft: 8,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiCheckbox
    // -------------------------------------------------------------------------
    MuiCheckbox: {
      defaultProps: {
        color: 'primary',
      },
      styleOverrides: {
        root: {
          padding: 9,
          color: 'rgba(0, 0, 0, 0.54)',
          '&.Mui-checked': {
            color: firebasePalette.firebaseBlue[500],
          },
          '&.Mui-disabled': {
            color: 'rgba(0, 0, 0, 0.26)',
          },
        },
        colorPrimary: {
          '&.Mui-checked': {
            color: firebasePalette.firebaseBlue[500],
          },
        },
        colorSecondary: {
          '&.Mui-checked': {
            color: firebasePalette.amber[700],
          },
        },
        indeterminate: {
          color: firebasePalette.firebaseBlue[500],
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiRadio
    // -------------------------------------------------------------------------
    MuiRadio: {
      defaultProps: {
        color: 'primary',
      },
      styleOverrides: {
        root: {
          padding: 9,
          color: 'rgba(0, 0, 0, 0.54)',
          '&.Mui-checked': {
            color: firebasePalette.firebaseBlue[500],
          },
          '&.Mui-disabled': {
            color: 'rgba(0, 0, 0, 0.26)',
          },
        },
        colorPrimary: {
          '&.Mui-checked': {
            color: firebasePalette.firebaseBlue[500],
          },
        },
        colorSecondary: {
          '&.Mui-checked': {
            color: firebasePalette.amber[700],
          },
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiSwitch
    // -------------------------------------------------------------------------
    MuiSwitch: {
      defaultProps: {
        color: 'primary',
      },
      styleOverrides: {
        root: {
          width: 58,
          height: 38,
          padding: 12,
        },
        switchBase: {
          padding: 9,
          '&.Mui-checked': {
            transform: 'translateX(20px)',
            color: '#FFFFFF',
            '& + .MuiSwitch-track': {
              backgroundColor: firebasePalette.firebaseBlue[500],
              opacity: 1,
              border: 0,
            },
          },
          '&.Mui-disabled': {
            color: firebasePalette.gray[400],
            '& + .MuiSwitch-track': {
              opacity: 0.12,
            },
          },
        },
        thumb: {
          width: 20,
          height: 20,
          boxShadow: shadows[1],
        },
        track: {
          borderRadius: 10,
          backgroundColor: firebasePalette.gray[400],
          opacity: 1,
          transition: 'background-color 150ms cubic-bezier(0.4, 0, 0.2, 1)',
        },
        colorPrimary: {
          '&.Mui-checked': {
            color: '#FFFFFF',
            '& + .MuiSwitch-track': {
              backgroundColor: firebasePalette.firebaseBlue[500],
            },
          },
        },
        colorSecondary: {
          '&.Mui-checked': {
            color: '#FFFFFF',
            '& + .MuiSwitch-track': {
              backgroundColor: firebasePalette.amber[500],
            },
          },
        },
        sizeSmall: {
          width: 40,
          height: 24,
          padding: 4,
          '& .MuiSwitch-switchBase': {
            padding: 2,
            '&.Mui-checked': {
              transform: 'translateX(16px)',
            },
          },
          '& .MuiSwitch-thumb': {
            width: 16,
            height: 16,
          },
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiSlider
    // -------------------------------------------------------------------------
    MuiSlider: {
      defaultProps: {
        color: 'primary',
      },
      styleOverrides: {
        root: {
          color: firebasePalette.firebaseBlue[500],
          height: 4,
          padding: '15px 0',
        },
        rail: {
          height: 4,
          borderRadius: 2,
          backgroundColor: firebasePalette.gray[300],
          opacity: 1,
        },
        track: {
          height: 4,
          borderRadius: 2,
          border: 'none',
        },
        thumb: {
          width: 20,
          height: 20,
          backgroundColor: '#FFFFFF',
          border: `2px solid ${firebasePalette.firebaseBlue[500]}`,
          boxShadow: shadows[1],
          '&:hover': {
            boxShadow: `0 0 0 8px ${alpha(firebasePalette.firebaseBlue[500], 0.16)}`,
          },
          '&.Mui-focusVisible': {
            boxShadow: `0 0 0 8px ${alpha(firebasePalette.firebaseBlue[500], 0.16)}`,
          },
          '&.Mui-active': {
            boxShadow: `0 0 0 14px ${alpha(firebasePalette.firebaseBlue[500], 0.16)}`,
          },
          '&.Mui-disabled': {
            backgroundColor: firebasePalette.gray[400],
            border: `2px solid ${firebasePalette.gray[400]}`,
          },
        },
        valueLabel: {
          backgroundColor: firebasePalette.gray[800],
          borderRadius: 4,
          padding: '4px 8px',
          fontSize: '0.75rem',
        },
        mark: {
          backgroundColor: firebasePalette.gray[400],
          width: 4,
          height: 4,
          borderRadius: '50%',
        },
        markActive: {
          backgroundColor: '#FFFFFF',
        },
        markLabel: {
          fontSize: '0.75rem',
          color: 'rgba(0, 0, 0, 0.6)',
        },
        colorSecondary: {
          color: firebasePalette.amber[500],
          '& .MuiSlider-thumb': {
            borderColor: firebasePalette.amber[500],
          },
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiChip
    // -------------------------------------------------------------------------
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          height: 32,
          fontSize: '0.8125rem',
          fontWeight: 400,
        },
        filled: {
          backgroundColor: firebasePalette.gray[200],
          color: 'rgba(0, 0, 0, 0.87)',
          '&:hover': {
            backgroundColor: firebasePalette.gray[300],
          },
        },
        filledPrimary: {
          backgroundColor: firebasePalette.firebaseBlue[500],
          color: '#FFFFFF',
          '&:hover': {
            backgroundColor: firebasePalette.firebaseBlue[600],
          },
        },
        filledSecondary: {
          backgroundColor: firebasePalette.amber[500],
          color: 'rgba(0, 0, 0, 0.87)',
          '&:hover': {
            backgroundColor: firebasePalette.amber[600],
          },
        },
        outlined: {
          borderColor: firebasePalette.gray[400],
        },
        outlinedPrimary: {
          borderColor: firebasePalette.firebaseBlue[500],
          color: firebasePalette.firebaseBlue[500],
        },
        outlinedSecondary: {
          borderColor: firebasePalette.amber[500],
          color: firebasePalette.amber[700],
        },
        avatar: {
          marginLeft: 4,
          marginRight: -6,
          width: 24,
          height: 24,
          fontSize: '0.75rem',
        },
        avatarColorPrimary: {
          backgroundColor: firebasePalette.firebaseBlue[700],
          color: '#FFFFFF',
        },
        avatarColorSecondary: {
          backgroundColor: firebasePalette.amber[700],
          color: '#FFFFFF',
        },
        icon: {
          marginLeft: 5,
          marginRight: -6,
          fontSize: 18,
        },
        iconColorPrimary: {
          color: 'inherit',
        },
        iconColorSecondary: {
          color: 'inherit',
        },
        deleteIcon: {
          fontSize: 18,
          marginRight: 5,
          color: 'rgba(0, 0, 0, 0.26)',
          '&:hover': {
            color: 'rgba(0, 0, 0, 0.4)',
          },
        },
        deleteIconColorPrimary: {
          color: alpha('#FFFFFF', 0.7),
          '&:hover': {
            color: '#FFFFFF',
          },
        },
        deleteIconColorSecondary: {
          color: alpha('rgba(0, 0, 0, 0.87)', 0.7),
          '&:hover': {
            color: 'rgba(0, 0, 0, 0.87)',
          },
        },
        label: {
          paddingLeft: 12,
          paddingRight: 12,
        },
        labelSmall: {
          paddingLeft: 8,
          paddingRight: 8,
        },
        sizeSmall: {
          height: 24,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiAvatar
    // -------------------------------------------------------------------------
    MuiAvatar: {
      styleOverrides: {
        root: {
          width: 40,
          height: 40,
          fontSize: '1.25rem',
          backgroundColor: firebasePalette.gray[400],
          color: '#FFFFFF',
        },
        colorDefault: {
          backgroundColor: firebasePalette.gray[400],
          color: '#FFFFFF',
        },
        rounded: {
          borderRadius: 4,
        },
        square: {
          borderRadius: 0,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiAvatarGroup
    // -------------------------------------------------------------------------
    MuiAvatarGroup: {
      styleOverrides: {
        root: {
          '& .MuiAvatar-root': {
            border: '2px solid #FFFFFF',
            marginLeft: -8,
          },
        },
        avatar: {
          border: '2px solid #FFFFFF',
          backgroundColor: firebasePalette.gray[400],
          fontSize: '0.875rem',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiBadge
    // -------------------------------------------------------------------------
    MuiBadge: {
      styleOverrides: {
        badge: {
          minWidth: 20,
          height: 20,
          padding: '0 6px',
          fontSize: '0.75rem',
          fontWeight: 500,
          lineHeight: '20px',
        },
        colorPrimary: {
          backgroundColor: firebasePalette.firebaseBlue[500],
          color: '#FFFFFF',
        },
        colorSecondary: {
          backgroundColor: firebasePalette.amber[500],
          color: 'rgba(0, 0, 0, 0.87)',
        },
        colorError: {
          backgroundColor: firebasePalette.error.main,
          color: '#FFFFFF',
        },
        colorInfo: {
          backgroundColor: firebasePalette.info.main,
          color: '#FFFFFF',
        },
        colorSuccess: {
          backgroundColor: firebasePalette.success.main,
          color: '#FFFFFF',
        },
        colorWarning: {
          backgroundColor: firebasePalette.warning.main,
          color: 'rgba(0, 0, 0, 0.87)',
        },
        dot: {
          minWidth: 8,
          height: 8,
          padding: 0,
          borderRadius: '50%',
        },
        anchorOriginTopRightRectangular: {
          transform: 'scale(1) translate(50%, -50%)',
        },
        anchorOriginBottomRightRectangular: {
          transform: 'scale(1) translate(50%, 50%)',
        },
        anchorOriginTopLeftRectangular: {
          transform: 'scale(1) translate(-50%, -50%)',
        },
        anchorOriginBottomLeftRectangular: {
          transform: 'scale(1) translate(-50%, 50%)',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiTooltip
    // -------------------------------------------------------------------------
    MuiTooltip: {
      defaultProps: {
        arrow: false,
        placement: 'bottom',
      },
      styleOverrides: {
        tooltip: {
          backgroundColor: firebasePalette.gray[800],
          color: '#FFFFFF',
          fontSize: '0.75rem',
          fontWeight: 500,
          padding: '6px 10px',
          borderRadius: 4,
          maxWidth: 300,
        },
        arrow: {
          color: firebasePalette.gray[800],
        },
        tooltipPlacementTop: {
          marginBottom: 8,
        },
        tooltipPlacementBottom: {
          marginTop: 8,
        },
        tooltipPlacementLeft: {
          marginRight: 8,
        },
        tooltipPlacementRight: {
          marginLeft: 8,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiDialog
    // -------------------------------------------------------------------------
    MuiDialog: {
      defaultProps: {
        maxWidth: 'sm',
      },
      styleOverrides: {
        paper: {
          borderRadius: 8,
          boxShadow: shadows[24],
          backgroundImage: 'none',
        },
        paperWidthXs: {
          maxWidth: 444,
        },
        paperWidthSm: {
          maxWidth: 600,
        },
        paperWidthMd: {
          maxWidth: 960,
        },
        paperWidthLg: {
          maxWidth: 1280,
        },
        paperWidthXl: {
          maxWidth: 1920,
        },
        paperFullWidth: {
          width: 'calc(100% - 64px)',
        },
        paperFullScreen: {
          borderRadius: 0,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiDialogTitle
    // -------------------------------------------------------------------------
    MuiDialogTitle: {
      styleOverrides: {
        root: {
          padding: '16px 24px',
          fontSize: '1.25rem',
          fontWeight: 500,
          fontFamily: '"Google Sans", Roboto, sans-serif',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiDialogContent
    // -------------------------------------------------------------------------
    MuiDialogContent: {
      styleOverrides: {
        root: {
          padding: '8px 24px 20px',
          overflowY: 'auto',
        },
        dividers: {
          borderTop: `1px solid ${firebasePalette.gray[200]}`,
          borderBottom: `1px solid ${firebasePalette.gray[200]}`,
          padding: '16px 24px',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiDialogContentText
    // -------------------------------------------------------------------------
    MuiDialogContentText: {
      styleOverrides: {
        root: {
          color: 'rgba(0, 0, 0, 0.6)',
          marginBottom: 16,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiDialogActions
    // -------------------------------------------------------------------------
    MuiDialogActions: {
      styleOverrides: {
        root: {
          padding: '8px 24px 16px',
          justifyContent: 'flex-end',
        },
        spacing: {
          '& > :not(:first-of-type)': {
            marginLeft: 8,
          },
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiDrawer
    // -------------------------------------------------------------------------
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundImage: 'none',
          backgroundColor: '#FFFFFF',
        },
        paperAnchorLeft: {
          borderRight: `1px solid ${firebasePalette.gray[200]}`,
        },
        paperAnchorRight: {
          borderLeft: `1px solid ${firebasePalette.gray[200]}`,
        },
        paperAnchorTop: {
          borderBottom: `1px solid ${firebasePalette.gray[200]}`,
        },
        paperAnchorBottom: {
          borderTop: `1px solid ${firebasePalette.gray[200]}`,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiMenu
    // -------------------------------------------------------------------------
    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: 4,
          boxShadow: shadows[8],
          backgroundImage: 'none',
          marginTop: 4,
        },
        list: {
          padding: '8px 0',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiMenuItem
    // -------------------------------------------------------------------------
    MuiMenuItem: {
      styleOverrides: {
        root: {
          minHeight: 48,
          padding: '6px 16px',
          fontSize: '1rem',
          '&:hover': {
            backgroundColor: firebasePalette.gray[100],
          },
          '&.Mui-selected': {
            backgroundColor: alpha(firebasePalette.firebaseBlue[500], 0.08),
            '&:hover': {
              backgroundColor: alpha(firebasePalette.firebaseBlue[500], 0.12),
            },
          },
          '&.Mui-focusVisible': {
            backgroundColor: firebasePalette.gray[100],
          },
        },
        dense: {
          minHeight: 36,
          padding: '4px 16px',
          fontSize: '0.875rem',
        },
        gutters: {
          paddingLeft: 16,
          paddingRight: 16,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiList
    // -------------------------------------------------------------------------
    MuiList: {
      styleOverrides: {
        root: {
          padding: '8px 0',
        },
        padding: {
          paddingTop: 8,
          paddingBottom: 8,
        },
        dense: {
          paddingTop: 4,
          paddingBottom: 4,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiListItem
    // -------------------------------------------------------------------------
    MuiListItem: {
      styleOverrides: {
        root: {
          paddingTop: 8,
          paddingBottom: 8,
        },
        dense: {
          paddingTop: 4,
          paddingBottom: 4,
        },
        gutters: {
          paddingLeft: 16,
          paddingRight: 16,
        },
        divider: {
          borderBottom: `1px solid ${firebasePalette.gray[200]}`,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiListItemButton
    // -------------------------------------------------------------------------
    MuiListItemButton: {
      styleOverrides: {
        root: {
          paddingTop: 8,
          paddingBottom: 8,
          '&:hover': {
            backgroundColor: firebasePalette.gray[100],
          },
          '&.Mui-selected': {
            backgroundColor: alpha(firebasePalette.firebaseBlue[500], 0.08),
            '&:hover': {
              backgroundColor: alpha(firebasePalette.firebaseBlue[500], 0.12),
            },
            '& .MuiListItemIcon-root': {
              color: firebasePalette.firebaseBlue[500],
            },
            '& .MuiListItemText-primary': {
              color: firebasePalette.firebaseBlue[500],
              fontWeight: 500,
            },
          },
        },
        dense: {
          paddingTop: 4,
          paddingBottom: 4,
        },
        gutters: {
          paddingLeft: 16,
          paddingRight: 16,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiListItemIcon
    // -------------------------------------------------------------------------
    MuiListItemIcon: {
      styleOverrides: {
        root: {
          minWidth: 40,
          color: 'rgba(0, 0, 0, 0.54)',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiListItemText
    // -------------------------------------------------------------------------
    MuiListItemText: {
      styleOverrides: {
        root: {
          marginTop: 4,
          marginBottom: 4,
        },
        primary: {
          fontSize: '1rem',
          fontWeight: 400,
          color: 'rgba(0, 0, 0, 0.87)',
        },
        secondary: {
          fontSize: '0.875rem',
          color: 'rgba(0, 0, 0, 0.6)',
        },
        dense: {
          fontSize: '0.875rem',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiListItemAvatar
    // -------------------------------------------------------------------------
    MuiListItemAvatar: {
      styleOverrides: {
        root: {
          minWidth: 56,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiListItemSecondaryAction
    // -------------------------------------------------------------------------
    MuiListItemSecondaryAction: {
      styleOverrides: {
        root: {
          right: 16,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiListSubheader
    // -------------------------------------------------------------------------
    MuiListSubheader: {
      styleOverrides: {
        root: {
          lineHeight: '48px',
          color: 'rgba(0, 0, 0, 0.6)',
          fontSize: '0.875rem',
          fontWeight: 500,
          backgroundColor: '#FFFFFF',
        },
        sticky: {
          backgroundColor: '#FFFFFF',
        },
        gutters: {
          paddingLeft: 16,
          paddingRight: 16,
        },
        inset: {
          paddingLeft: 72,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiDivider
    // -------------------------------------------------------------------------
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: firebasePalette.gray[200],
        },
        light: {
          borderColor: firebasePalette.gray[100],
        },
        middle: {
          marginLeft: 16,
          marginRight: 16,
        },
        inset: {
          marginLeft: 72,
        },
        vertical: {
          height: 'auto',
          alignSelf: 'stretch',
        },
        textAlignLeft: {
          '&::before': {
            width: '5%',
          },
        },
        textAlignRight: {
          '&::after': {
            width: '5%',
          },
        },
        wrapper: {
          display: 'inline-block',
          padding: '0 8px',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiTable
    // -------------------------------------------------------------------------
    MuiTable: {
      styleOverrides: {
        root: {
          borderCollapse: 'collapse',
          borderSpacing: 0,
        },
        stickyHeader: {
          borderCollapse: 'separate',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiTableContainer
    // -------------------------------------------------------------------------
    MuiTableContainer: {
      styleOverrides: {
        root: {
          overflowX: 'auto',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiTableHead
    // -------------------------------------------------------------------------
    MuiTableHead: {
      styleOverrides: {
        root: {
          '& .MuiTableCell-root': {
            fontWeight: 500,
            color: 'rgba(0, 0, 0, 0.87)',
            backgroundColor: firebasePalette.gray[50],
            borderBottom: `2px solid ${firebasePalette.gray[300]}`,
          },
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiTableBody
    // -------------------------------------------------------------------------
    MuiTableBody: {
      styleOverrides: {
        root: {
          '& .MuiTableRow-root': {
            '&:hover': {
              backgroundColor: firebasePalette.gray[50],
            },
            '&:last-child .MuiTableCell-root': {
              borderBottom: 'none',
            },
          },
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiTableRow
    // -------------------------------------------------------------------------
    MuiTableRow: {
      styleOverrides: {
        root: {
          '&.Mui-selected': {
            backgroundColor: alpha(firebasePalette.firebaseBlue[500], 0.08),
            '&:hover': {
              backgroundColor: alpha(firebasePalette.firebaseBlue[500], 0.12),
            },
          },
          '&:hover': {
            backgroundColor: firebasePalette.gray[50],
          },
        },
        head: {
          '&:hover': {
            backgroundColor: 'transparent',
          },
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiTableCell
    // -------------------------------------------------------------------------
    MuiTableCell: {
      styleOverrides: {
        root: {
          padding: '16px',
          borderBottom: `1px solid ${firebasePalette.gray[200]}`,
          fontSize: '0.875rem',
        },
        head: {
          fontWeight: 500,
          color: 'rgba(0, 0, 0, 0.87)',
          lineHeight: '1.5rem',
        },
        body: {
          color: 'rgba(0, 0, 0, 0.87)',
        },
        footer: {
          color: 'rgba(0, 0, 0, 0.6)',
          fontSize: '0.75rem',
        },
        stickyHeader: {
          backgroundColor: firebasePalette.gray[50],
        },
        sizeSmall: {
          padding: '6px 16px',
        },
        paddingCheckbox: {
          width: 48,
          padding: '0 0 0 4px',
        },
        alignLeft: {
          textAlign: 'left',
        },
        alignCenter: {
          textAlign: 'center',
        },
        alignRight: {
          textAlign: 'right',
          flexDirection: 'row-reverse',
        },
        alignJustify: {
          textAlign: 'justify',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiTableSortLabel
    // -------------------------------------------------------------------------
    MuiTableSortLabel: {
      styleOverrides: {
        root: {
          cursor: 'pointer',
          display: 'inline-flex',
          justifyContent: 'flex-start',
          flexDirection: 'inherit',
          alignItems: 'center',
          '&:hover': {
            color: 'rgba(0, 0, 0, 0.87)',
            '& .MuiTableSortLabel-icon': {
              opacity: 0.5,
            },
          },
          '&.Mui-active': {
            color: 'rgba(0, 0, 0, 0.87)',
            '& .MuiTableSortLabel-icon': {
              color: 'rgba(0, 0, 0, 0.87)',
              opacity: 1,
            },
          },
        },
        icon: {
          marginLeft: 4,
          marginRight: 4,
          opacity: 0,
          transition: 'opacity 200ms cubic-bezier(0.4, 0, 0.2, 1), transform 200ms cubic-bezier(0.4, 0, 0.2, 1)',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiTablePagination
    // -------------------------------------------------------------------------
    MuiTablePagination: {
      styleOverrides: {
        root: {
          borderBottom: 'none',
          overflow: 'visible',
        },
        toolbar: {
          minHeight: 52,
          paddingRight: 2,
        },
        selectLabel: {
          fontSize: '0.875rem',
          color: 'rgba(0, 0, 0, 0.6)',
        },
        displayedRows: {
          fontSize: '0.875rem',
          color: 'rgba(0, 0, 0, 0.87)',
        },
        select: {
          paddingLeft: 8,
          paddingRight: 24,
        },
        selectIcon: {
          top: 'calc(50% - 12px)',
        },
        actions: {
          marginLeft: 20,
          '& .MuiIconButton-root': {
            padding: 8,
          },
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiTabs
    // -------------------------------------------------------------------------
    MuiTabs: {
      styleOverrides: {
        root: {
          minHeight: 48,
        },
        indicator: {
          height: 2,
          backgroundColor: firebasePalette.firebaseBlue[500],
        },
        scrollButtons: {
          width: 40,
        },
        flexContainer: {
          gap: 0,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiTab
    // -------------------------------------------------------------------------
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: 'uppercase',
          fontWeight: 500,
          fontSize: '0.875rem',
          minWidth: 90,
          minHeight: 48,
          padding: '12px 16px',
          color: 'rgba(0, 0, 0, 0.6)',
          '&:hover': {
            color: firebasePalette.firebaseBlue[500],
            opacity: 1,
          },
          '&.Mui-selected': {
            color: firebasePalette.firebaseBlue[500],
          },
          '&.Mui-disabled': {
            color: 'rgba(0, 0, 0, 0.38)',
          },
        },
        textColorPrimary: {
          '&.Mui-selected': {
            color: firebasePalette.firebaseBlue[500],
          },
        },
        textColorSecondary: {
          '&.Mui-selected': {
            color: firebasePalette.amber[700],
          },
        },
        wrapped: {
          fontSize: '0.75rem',
        },
        labelIcon: {
          minHeight: 72,
          paddingTop: 9,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiAccordion
    // -------------------------------------------------------------------------
    MuiAccordion: {
      defaultProps: {
        elevation: 1,
        disableGutters: false,
      },
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          borderRadius: 4,
          '&::before': {
            display: 'none',
          },
          '&.Mui-expanded': {
            margin: '16px 0',
            '&:first-of-type': {
              marginTop: 0,
            },
            '&:last-of-type': {
              marginBottom: 0,
            },
          },
          '&:first-of-type': {
            borderTopLeftRadius: 4,
            borderTopRightRadius: 4,
          },
          '&:last-of-type': {
            borderBottomLeftRadius: 4,
            borderBottomRightRadius: 4,
          },
        },
        rounded: {
          borderRadius: 4,
          '&:first-of-type': {
            borderTopLeftRadius: 4,
            borderTopRightRadius: 4,
          },
          '&:last-of-type': {
            borderBottomLeftRadius: 4,
            borderBottomRightRadius: 4,
          },
        },
        gutters: {
          '& .MuiAccordionDetails-root': {
            padding: '8px 16px 16px',
          },
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiAccordionSummary
    // -------------------------------------------------------------------------
    MuiAccordionSummary: {
      styleOverrides: {
        root: {
          minHeight: 48,
          padding: '0 16px',
          '&.Mui-expanded': {
            minHeight: 64,
          },
          '&:hover': {
            backgroundColor: firebasePalette.gray[50],
          },
        },
        content: {
          margin: '12px 0',
          '&.Mui-expanded': {
            margin: '20px 0',
          },
        },
        expandIconWrapper: {
          color: 'rgba(0, 0, 0, 0.54)',
          '&.Mui-expanded': {
            transform: 'rotate(180deg)',
          },
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiAccordionDetails
    // -------------------------------------------------------------------------
    MuiAccordionDetails: {
      styleOverrides: {
        root: {
          padding: '8px 16px 16px',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiAccordionActions
    // -------------------------------------------------------------------------
    MuiAccordionActions: {
      styleOverrides: {
        root: {
          padding: '8px 16px 16px',
          justifyContent: 'flex-end',
        },
        spacing: {
          '& > :not(:first-of-type)': {
            marginLeft: 8,
          },
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiBreadcrumbs
    // -------------------------------------------------------------------------
    MuiBreadcrumbs: {
      styleOverrides: {
        root: {
          fontSize: '0.875rem',
        },
        separator: {
          marginLeft: 8,
          marginRight: 8,
          color: 'rgba(0, 0, 0, 0.54)',
        },
        ol: {
          flexWrap: 'wrap',
          alignItems: 'center',
        },
        li: {
          '& a': {
            color: firebasePalette.firebaseBlue[500],
            textDecoration: 'none',
            '&:hover': {
              textDecoration: 'underline',
            },
          },
          '&:last-child': {
            color: 'rgba(0, 0, 0, 0.6)',
          },
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiLink
    // -------------------------------------------------------------------------
    MuiLink: {
      defaultProps: {
        underline: 'hover',
      },
      styleOverrides: {
        root: {
          color: firebasePalette.firebaseBlue[500],
          textDecorationColor: alpha(firebasePalette.firebaseBlue[500], 0.4),
          '&:hover': {
            color: firebasePalette.firebaseBlue[700],
          },
        },
        underlineNone: {
          textDecoration: 'none',
        },
        underlineHover: {
          textDecoration: 'none',
          '&:hover': {
            textDecoration: 'underline',
          },
        },
        underlineAlways: {
          textDecoration: 'underline',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiStepper
    // -------------------------------------------------------------------------
    MuiStepper: {
      styleOverrides: {
        root: {
          padding: 24,
        },
        horizontal: {
          flexDirection: 'row',
          alignItems: 'center',
        },
        vertical: {
          flexDirection: 'column',
        },
        alternativeLabel: {
          alignItems: 'flex-start',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiStep
    // -------------------------------------------------------------------------
    MuiStep: {
      styleOverrides: {
        root: {
          padding: 0,
        },
        horizontal: {
          paddingLeft: 8,
          paddingRight: 8,
        },
        vertical: {
          padding: '8px 0',
        },
        alternativeLabel: {
          flex: 1,
          position: 'relative',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiStepLabel
    // -------------------------------------------------------------------------
    MuiStepLabel: {
      styleOverrides: {
        root: {
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        },
        iconContainer: {
          display: 'flex',
          flexShrink: 0,
          paddingRight: 8,
        },
        label: {
          fontSize: '0.875rem',
          color: 'rgba(0, 0, 0, 0.6)',
          '&.Mui-active': {
            color: 'rgba(0, 0, 0, 0.87)',
            fontWeight: 500,
          },
          '&.Mui-completed': {
            color: 'rgba(0, 0, 0, 0.87)',
            fontWeight: 500,
          },
          '&.Mui-error': {
            color: firebasePalette.error.main,
          },
        },
        alternativeLabel: {
          textAlign: 'center',
          marginTop: 16,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiStepIcon
    // -------------------------------------------------------------------------
    MuiStepIcon: {
      styleOverrides: {
        root: {
          color: firebasePalette.gray[400],
          '&.Mui-active': {
            color: firebasePalette.firebaseBlue[500],
          },
          '&.Mui-completed': {
            color: firebasePalette.success.main,
          },
          '&.Mui-error': {
            color: firebasePalette.error.main,
          },
        },
        text: {
          fill: '#FFFFFF',
          fontSize: '0.75rem',
          fontWeight: 500,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiStepConnector
    // -------------------------------------------------------------------------
    MuiStepConnector: {
      styleOverrides: {
        root: {
          flex: '1 1 auto',
        },
        line: {
          borderColor: firebasePalette.gray[300],
          borderTopWidth: 1,
        },
        lineHorizontal: {
          borderTopStyle: 'solid',
        },
        lineVertical: {
          borderLeftStyle: 'solid',
          borderLeftWidth: 1,
          minHeight: 24,
          marginLeft: 12,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiStepContent
    // -------------------------------------------------------------------------
    MuiStepContent: {
      styleOverrides: {
        root: {
          marginTop: 8,
          marginLeft: 12,
          paddingLeft: 20,
          paddingRight: 8,
          borderLeft: `1px solid ${firebasePalette.gray[300]}`,
        },
        last: {
          borderLeft: 'none',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiAlert
    // -------------------------------------------------------------------------
    MuiAlert: {
      defaultProps: {
        variant: 'standard',
      },
      styleOverrides: {
        root: {
          borderRadius: 4,
          padding: '6px 16px',
          alignItems: 'center',
        },
        standardSuccess: {
          backgroundColor: alpha(firebasePalette.success.main, 0.12),
          color: firebasePalette.success.dark,
          '& .MuiAlert-icon': {
            color: firebasePalette.success.main,
          },
        },
        standardError: {
          backgroundColor: alpha(firebasePalette.error.main, 0.12),
          color: firebasePalette.error.dark,
          '& .MuiAlert-icon': {
            color: firebasePalette.error.main,
          },
        },
        standardWarning: {
          backgroundColor: alpha(firebasePalette.warning.main, 0.12),
          color: firebasePalette.warning.dark,
          '& .MuiAlert-icon': {
            color: firebasePalette.warning.main,
          },
        },
        standardInfo: {
          backgroundColor: alpha(firebasePalette.info.main, 0.12),
          color: firebasePalette.info.dark,
          '& .MuiAlert-icon': {
            color: firebasePalette.info.main,
          },
        },
        filledSuccess: {
          backgroundColor: firebasePalette.success.main,
          color: '#FFFFFF',
        },
        filledError: {
          backgroundColor: firebasePalette.error.main,
          color: '#FFFFFF',
        },
        filledWarning: {
          backgroundColor: firebasePalette.warning.main,
          color: 'rgba(0, 0, 0, 0.87)',
        },
        filledInfo: {
          backgroundColor: firebasePalette.info.main,
          color: '#FFFFFF',
        },
        outlinedSuccess: {
          borderColor: firebasePalette.success.main,
          color: firebasePalette.success.dark,
          '& .MuiAlert-icon': {
            color: firebasePalette.success.main,
          },
        },
        outlinedError: {
          borderColor: firebasePalette.error.main,
          color: firebasePalette.error.dark,
          '& .MuiAlert-icon': {
            color: firebasePalette.error.main,
          },
        },
        outlinedWarning: {
          borderColor: firebasePalette.warning.main,
          color: firebasePalette.warning.dark,
          '& .MuiAlert-icon': {
            color: firebasePalette.warning.main,
          },
        },
        outlinedInfo: {
          borderColor: firebasePalette.info.main,
          color: firebasePalette.info.dark,
          '& .MuiAlert-icon': {
            color: firebasePalette.info.main,
          },
        },
        icon: {
          padding: '7px 0',
          marginRight: 12,
          fontSize: 22,
        },
        message: {
          padding: '8px 0',
        },
        action: {
          padding: '4px 0 4px 16px',
          marginLeft: 'auto',
          marginRight: -8,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiAlertTitle
    // -------------------------------------------------------------------------
    MuiAlertTitle: {
      styleOverrides: {
        root: {
          fontWeight: 500,
          marginTop: -2,
          marginBottom: 4,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiSnackbar
    // -------------------------------------------------------------------------
    MuiSnackbar: {
      styleOverrides: {
        root: {
          left: 8,
          right: 8,
          bottom: 8,
          '@media (min-width: 600px)': {
            left: 24,
            right: 'auto',
            bottom: 24,
          },
        },
        anchorOriginTopCenter: {
          top: 8,
          left: '50%',
          right: 'auto',
          transform: 'translateX(-50%)',
          '@media (min-width: 600px)': {
            top: 24,
          },
        },
        anchorOriginBottomCenter: {
          bottom: 8,
          left: '50%',
          right: 'auto',
          transform: 'translateX(-50%)',
          '@media (min-width: 600px)': {
            bottom: 24,
          },
        },
        anchorOriginTopRight: {
          top: 8,
          left: 'auto',
          right: 8,
          '@media (min-width: 600px)': {
            top: 24,
            right: 24,
          },
        },
        anchorOriginBottomRight: {
          bottom: 8,
          left: 'auto',
          right: 8,
          '@media (min-width: 600px)': {
            bottom: 24,
            right: 24,
          },
        },
        anchorOriginTopLeft: {
          top: 8,
          '@media (min-width: 600px)': {
            top: 24,
            left: 24,
          },
        },
        anchorOriginBottomLeft: {
          bottom: 8,
          '@media (min-width: 600px)': {
            bottom: 24,
            left: 24,
          },
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiSnackbarContent
    // -------------------------------------------------------------------------
    MuiSnackbarContent: {
      styleOverrides: {
        root: {
          backgroundColor: firebasePalette.gray[800],
          color: '#FFFFFF',
          borderRadius: 4,
          boxShadow: shadows[6],
          flexWrap: 'nowrap',
          padding: '6px 16px',
        },
        message: {
          padding: '8px 0',
        },
        action: {
          paddingLeft: 16,
          marginRight: -8,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiLinearProgress
    // -------------------------------------------------------------------------
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          height: 4,
          borderRadius: 2,
          backgroundColor: firebasePalette.gray[200],
          overflow: 'hidden',
        },
        colorPrimary: {
          backgroundColor: alpha(firebasePalette.firebaseBlue[500], 0.2),
        },
        colorSecondary: {
          backgroundColor: alpha(firebasePalette.amber[500], 0.2),
        },
        bar: {
          borderRadius: 2,
        },
        barColorPrimary: {
          backgroundColor: firebasePalette.firebaseBlue[500],
        },
        barColorSecondary: {
          backgroundColor: firebasePalette.amber[500],
        },
        buffer: {
          backgroundColor: 'transparent',
        },
        dashed: {
          backgroundImage: 'none',
          animation: 'none',
        },
        bar1Indeterminate: {
          animation: 'indeterminate1 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite',
        },
        bar2Indeterminate: {
          animation: 'indeterminate2 2.1s cubic-bezier(0.165, 0.84, 0.44, 1) 1.15s infinite',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiCircularProgress
    // -------------------------------------------------------------------------
    MuiCircularProgress: {
      styleOverrides: {
        root: {
          color: firebasePalette.firebaseBlue[500],
        },
        colorPrimary: {
          color: firebasePalette.firebaseBlue[500],
        },
        colorSecondary: {
          color: firebasePalette.amber[500],
        },
        circle: {
          strokeLinecap: 'round',
        },
        circleIndeterminate: {
          animation: 'circular-rotate 1.4s linear infinite',
        },
        circleDeterminate: {
          transition: 'stroke-dashoffset 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiSkeleton
    // -------------------------------------------------------------------------
    MuiSkeleton: {
      styleOverrides: {
        root: {
          backgroundColor: alpha(firebasePalette.gray[900], 0.11),
        },
        rectangular: {
          borderRadius: 4,
        },
        rounded: {
          borderRadius: 4,
        },
        circular: {
          borderRadius: '50%',
        },
        text: {
          borderRadius: 4,
          transform: 'scale(1, 0.6)',
        },
        pulse: {
          animation: 'pulse 1.5s ease-in-out 0.5s infinite',
        },
        wave: {
          '&::after': {
            background: `linear-gradient(90deg, transparent, ${alpha(firebasePalette.gray[50], 0.5)}, transparent)`,
          },
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiRating
    // -------------------------------------------------------------------------
    MuiRating: {
      styleOverrides: {
        root: {
          color: firebasePalette.amber[500],
        },
        iconEmpty: {
          color: firebasePalette.gray[300],
        },
        iconFilled: {
          color: firebasePalette.amber[500],
        },
        iconHover: {
          color: firebasePalette.amber[600],
        },
        iconFocus: {
          color: firebasePalette.amber[600],
        },
        decimal: {
          position: 'relative',
        },
        sizeSmall: {
          fontSize: '1.125rem',
        },
        sizeMedium: {
          fontSize: '1.5rem',
        },
        sizeLarge: {
          fontSize: '1.875rem',
        },
        readOnly: {
          pointerEvents: 'none',
        },
        disabled: {
          opacity: 0.5,
          pointerEvents: 'none',
        },
        label: {
          cursor: 'inherit',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiPagination
    // -------------------------------------------------------------------------
    MuiPagination: {
      defaultProps: {
        color: 'primary',
        shape: 'rounded',
      },
      styleOverrides: {
        root: {
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          padding: 0,
          margin: 0,
          listStyle: 'none',
        },
        ul: {
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          padding: 0,
          margin: 0,
          listStyle: 'none',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiPaginationItem
    // -------------------------------------------------------------------------
    MuiPaginationItem: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          minWidth: 32,
          height: 32,
          padding: '0 6px',
          margin: '0 3px',
          fontSize: '0.875rem',
          fontWeight: 400,
          color: 'rgba(0, 0, 0, 0.87)',
          '&:hover': {
            backgroundColor: firebasePalette.gray[100],
          },
          '&.Mui-selected': {
            backgroundColor: firebasePalette.firebaseBlue[500],
            color: '#FFFFFF',
            '&:hover': {
              backgroundColor: firebasePalette.firebaseBlue[600],
            },
          },
          '&.Mui-disabled': {
            opacity: 0.38,
          },
        },
        outlined: {
          border: `1px solid ${firebasePalette.gray[300]}`,
          '&.Mui-selected': {
            backgroundColor: firebasePalette.firebaseBlue[500],
            color: '#FFFFFF',
            borderColor: firebasePalette.firebaseBlue[500],
          },
        },
        rounded: {
          borderRadius: 4,
        },
        ellipsis: {
          height: 32,
          margin: '0 3px',
          padding: '0 6px',
        },
        sizeSmall: {
          minWidth: 26,
          height: 26,
          margin: '0 1px',
          padding: '0 4px',
          fontSize: '0.8125rem',
        },
        sizeLarge: {
          minWidth: 40,
          height: 40,
          margin: '0 4px',
          padding: '0 10px',
          fontSize: '1rem',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiAutocomplete
    // -------------------------------------------------------------------------
    MuiAutocomplete: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            padding: '3px 9px',
            '& .MuiAutocomplete-input': {
              padding: '7.5px 4px 7.5px 6px',
            },
          },
        },
        paper: {
          borderRadius: 4,
          boxShadow: shadows[8],
          marginTop: 4,
        },
        listbox: {
          padding: '8px 0',
          maxHeight: '40vh',
          '& .MuiAutocomplete-option': {
            minHeight: 48,
            padding: '6px 16px',
            '&[aria-selected="true"]': {
              backgroundColor: alpha(firebasePalette.firebaseBlue[500], 0.08),
            },
            '&.Mui-focused': {
              backgroundColor: firebasePalette.gray[100],
            },
            '&[aria-selected="true"].Mui-focused': {
              backgroundColor: alpha(firebasePalette.firebaseBlue[500], 0.12),
            },
          },
        },
        option: {
          minHeight: 48,
          padding: '6px 16px',
        },
        groupLabel: {
          lineHeight: '48px',
          color: 'rgba(0, 0, 0, 0.6)',
          fontSize: '0.875rem',
          fontWeight: 500,
          backgroundColor: '#FFFFFF',
        },
        groupUl: {
          padding: 0,
        },
        inputRoot: {
          flexWrap: 'wrap',
        },
        input: {
          width: 0,
          minWidth: 30,
        },
        tag: {
          margin: 3,
          maxWidth: 'calc(100% - 6px)',
        },
        endAdornment: {
          right: 9,
          top: 'calc(50% - 14px)',
        },
        clearIndicator: {
          marginRight: -2,
          padding: 4,
          color: 'rgba(0, 0, 0, 0.54)',
          '&:hover': {
            color: 'rgba(0, 0, 0, 0.87)',
          },
        },
        popupIndicator: {
          padding: 2,
          marginRight: -2,
          color: 'rgba(0, 0, 0, 0.54)',
        },
        popupIndicatorOpen: {
          transform: 'rotate(180deg)',
        },
        noOptions: {
          padding: '14px 16px',
          color: 'rgba(0, 0, 0, 0.6)',
        },
        loading: {
          padding: '14px 16px',
          color: 'rgba(0, 0, 0, 0.6)',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiSpeedDial
    // -------------------------------------------------------------------------
    MuiSpeedDial: {
      styleOverrides: {
        root: {
          position: 'fixed',
          bottom: 16,
          right: 16,
          zIndex: 1050,
        },
        fab: {
          backgroundColor: firebasePalette.firebaseBlue[500],
          color: '#FFFFFF',
          '&:hover': {
            backgroundColor: firebasePalette.firebaseBlue[600],
          },
        },
        actions: {
          paddingTop: 0,
          paddingBottom: 56 + 16,
        },
        actionsClosed: {
          transition: 'none',
        },
        directionUp: {
          flexDirection: 'column-reverse',
        },
        directionDown: {
          flexDirection: 'column',
        },
        directionLeft: {
          flexDirection: 'row-reverse',
        },
        directionRight: {
          flexDirection: 'row',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiSpeedDialAction
    // -------------------------------------------------------------------------
    MuiSpeedDialAction: {
      styleOverrides: {
        fab: {
          backgroundColor: '#FFFFFF',
          color: 'rgba(0, 0, 0, 0.87)',
          boxShadow: shadows[2],
          '&:hover': {
            backgroundColor: firebasePalette.gray[100],
          },
        },
        staticTooltipLabel: {
          backgroundColor: firebasePalette.gray[800],
          color: '#FFFFFF',
          fontSize: '0.75rem',
          fontWeight: 500,
          padding: '4px 8px',
          borderRadius: 4,
          whiteSpace: 'nowrap',
          boxShadow: shadows[6],
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiBottomNavigation
    // -------------------------------------------------------------------------
    MuiBottomNavigation: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          height: 56,
          boxShadow: '0px -1px 0px 0px rgba(0, 0, 0, 0.12)',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiBottomNavigationAction
    // -------------------------------------------------------------------------
    MuiBottomNavigationAction: {
      styleOverrides: {
        root: {
          minWidth: 80,
          maxWidth: 168,
          padding: '6px 12px 8px',
          color: 'rgba(0, 0, 0, 0.54)',
          '&.Mui-selected': {
            color: firebasePalette.firebaseBlue[500],
            paddingTop: 6,
          },
        },
        label: {
          fontSize: '0.75rem',
          opacity: 1,
          transition: 'font-size 0.2s, opacity 0.2s',
          '&.Mui-selected': {
            fontSize: '0.875rem',
          },
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiPopover
    // -------------------------------------------------------------------------
    MuiPopover: {
      styleOverrides: {
        paper: {
          borderRadius: 4,
          boxShadow: shadows[8],
          backgroundImage: 'none',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiPopper
    // -------------------------------------------------------------------------
    MuiPopper: {
      styleOverrides: {
        root: {
          zIndex: 1300,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiBackdrop
    // -------------------------------------------------------------------------
    MuiBackdrop: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
        },
        invisible: {
          backgroundColor: 'transparent',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiModal
    // -------------------------------------------------------------------------
    MuiModal: {
      styleOverrides: {
        root: {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiImageList
    // -------------------------------------------------------------------------
    MuiImageList: {
      styleOverrides: {
        root: {
          display: 'grid',
          overflowY: 'auto',
          listStyle: 'none',
          padding: 0,
          margin: 0,
        },
        masonry: {
          display: 'block',
          columnCount: 'auto',
        },
        quilted: {
          display: 'grid',
        },
        woven: {
          display: 'grid',
        },
        standard: {
          display: 'grid',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiImageListItem
    // -------------------------------------------------------------------------
    MuiImageListItem: {
      styleOverrides: {
        root: {
          display: 'block',
          position: 'relative',
          '& img': {
            objectFit: 'cover',
            width: '100%',
            height: '100%',
          },
        },
        standard: {
          display: 'flex',
          flexDirection: 'column',
        },
        woven: {
          height: '100%',
          alignSelf: 'center',
          '&:nth-of-type(odd)': {
            height: '100%',
          },
        },
        masonry: {
          display: 'block',
          breakInside: 'avoid',
        },
        quilted: {
          '& img': {
            objectFit: 'cover',
          },
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiImageListItemBar
    // -------------------------------------------------------------------------
    MuiImageListItemBar: {
      styleOverrides: {
        root: {
          position: 'absolute',
          left: 0,
          right: 0,
          background: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
        },
        positionBottom: {
          bottom: 0,
        },
        positionTop: {
          top: 0,
        },
        positionBelow: {
          position: 'relative',
          background: 'transparent',
        },
        titleWrap: {
          flexGrow: 1,
          padding: '12px 16px',
          color: '#FFFFFF',
          overflow: 'hidden',
        },
        titleWrapBelow: {
          padding: '6px 0 12px',
          marginLeft: 0,
          marginRight: 0,
        },
        title: {
          fontSize: '1rem',
          lineHeight: '24px',
          textOverflow: 'ellipsis',
          overflow: 'hidden',
          whiteSpace: 'nowrap',
        },
        subtitle: {
          fontSize: '0.75rem',
          lineHeight: 1,
          textOverflow: 'ellipsis',
          overflow: 'hidden',
          whiteSpace: 'nowrap',
          color: 'rgba(255, 255, 255, 0.7)',
        },
        actionIcon: {
          color: 'rgba(255, 255, 255, 0.54)',
        },
        actionIconActionPosLeft: {
          order: -1,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiTimeline
    // -------------------------------------------------------------------------
    MuiTimeline: {
      styleOverrides: {
        root: {
          padding: '6px 16px',
          margin: 0,
        },
        positionLeft: {
          '& .MuiTimelineItem-root::before': {
            flex: 0,
            padding: 0,
          },
        },
        positionRight: {
          '& .MuiTimelineItem-root::before': {
            flex: 0,
            padding: 0,
          },
        },
        positionAlternate: {
          '& .MuiTimelineItem-root:nth-of-type(even)': {
            flexDirection: 'row-reverse',
          },
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiTimelineItem
    // -------------------------------------------------------------------------
    MuiTimelineItem: {
      styleOverrides: {
        root: {
          display: 'flex',
          position: 'relative',
          minHeight: 70,
          '&::before': {
            content: '""',
            flex: 1,
            padding: '6px 16px',
          },
        },
        positionLeft: {
          flexDirection: 'row-reverse',
        },
        positionRight: {
          flexDirection: 'row',
        },
        positionAlternate: {},
        missingOppositeContent: {
          '&::before': {
            display: 'none',
          },
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiTimelineSeparator
    // -------------------------------------------------------------------------
    MuiTimelineSeparator: {
      styleOverrides: {
        root: {
          display: 'flex',
          flexDirection: 'column',
          flex: 0,
          alignItems: 'center',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiTimelineDot
    // -------------------------------------------------------------------------
    MuiTimelineDot: {
      styleOverrides: {
        root: {
          display: 'flex',
          alignSelf: 'baseline',
          borderStyle: 'solid',
          borderWidth: 2,
          padding: 4,
          borderRadius: '50%',
          boxShadow: shadows[1],
          margin: '11.5px 0',
        },
        filled: {
          borderColor: 'transparent',
        },
        outlined: {
          backgroundColor: 'transparent',
        },
        filledGrey: {
          borderColor: 'transparent',
          backgroundColor: firebasePalette.gray[400],
          color: '#FFFFFF',
        },
        filledPrimary: {
          borderColor: 'transparent',
          backgroundColor: firebasePalette.firebaseBlue[500],
          color: '#FFFFFF',
        },
        filledSecondary: {
          borderColor: 'transparent',
          backgroundColor: firebasePalette.amber[500],
          color: 'rgba(0, 0, 0, 0.87)',
        },
        outlinedGrey: {
          borderColor: firebasePalette.gray[400],
        },
        outlinedPrimary: {
          borderColor: firebasePalette.firebaseBlue[500],
        },
        outlinedSecondary: {
          borderColor: firebasePalette.amber[500],
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiTimelineConnector
    // -------------------------------------------------------------------------
    MuiTimelineConnector: {
      styleOverrides: {
        root: {
          width: 2,
          backgroundColor: firebasePalette.gray[300],
          flexGrow: 1,
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiTimelineContent
    // -------------------------------------------------------------------------
    MuiTimelineContent: {
      styleOverrides: {
        root: {
          flex: 1,
          padding: '6px 16px',
          textAlign: 'left',
        },
        positionLeft: {
          textAlign: 'right',
        },
        positionRight: {
          textAlign: 'left',
        },
        positionAlternate: {
          textAlign: 'right',
        },
      },
    },

    // -------------------------------------------------------------------------
    // MuiTimelineOppositeContent
    // -------------------------------------------------------------------------
    MuiTimelineOppositeContent: {
      styleOverrides: {
        root: {
          flex: 1,
          padding: '6px 16px',
          textAlign: 'right',
          color: 'rgba(0, 0, 0, 0.6)',
        },
        positionLeft: {
          textAlign: 'left',
        },
        positionRight: {
          textAlign: 'right',
        },
        positionAlternate: {
          textAlign: 'left',
        },
      },
    },
        MuiTimelineOppositeContent: {
      styleOverrides: {
        root: {
          color: '#5F6368',
          fontSize: '0.875rem',
          fontWeight: 500,
          padding: '6px 16px',
        },
      },
    },
    MuiTimelineSeparator: {
      styleOverrides: {
        root: {
          minWidth: 40,
        },
      },
    },
    MuiTimelineConnector: {
      styleOverrides: {
        root: {
          backgroundColor: '#DADCE0',
          width: 2,
        },
      },
    },
    MuiTimelineDot: {
      styleOverrides: {
        root: {
          margin: '8px 0',
          padding: 8,
          boxShadow: '0 1px 2px 0 rgba(60,64,67,0.3), 0 1px 3px 1px rgba(60,64,67,0.15)',
        },
        filled: {
          backgroundColor: '#1A73E8',
        },
        filledPrimary: {
          backgroundColor: '#1A73E8',
        },
        filledSecondary: {
          backgroundColor: '#FFCA28',
        },
        filledSuccess: {
          backgroundColor: '#34A853',
        },
        filledError: {
          backgroundColor: '#EA4335',
        },
        filledWarning: {
          backgroundColor: '#FBBC04',
        },
        filledInfo: {
          backgroundColor: '#4285F4',
        },
        outlined: {
          borderColor: '#1A73E8',
          borderWidth: 2,
        },
        outlinedPrimary: {
          borderColor: '#1A73E8',
        },
        outlinedSecondary: {
          borderColor: '#FFCA28',
        },
      },
      defaultProps: {
        variant: 'filled',
        color: 'primary',
      },
    },
    MuiTimelineContent: {
      styleOverrides: {
        root: {
          padding: '6px 16px',
          color: '#202124',
          fontSize: '0.875rem',
        },
      },
    },
    MuiTreeView: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          padding: 8,
        },
      },
      defaultProps: {
        defaultCollapseIcon: undefined,
        defaultExpandIcon: undefined,
      },
    },
    MuiTreeItem: {
      styleOverrides: {
        root: {
          '&:focus > .MuiTreeItem-content': {
            backgroundColor: 'rgba(26, 115, 232, 0.08)',
          },
        },
        content: {
          padding: '4px 8px',
          borderRadius: 4,
          '&:hover': {
            backgroundColor: 'rgba(60, 64, 67, 0.04)',
          },
          '&.Mui-selected': {
            backgroundColor: 'rgba(26, 115, 232, 0.12)',
            '&:hover': {
              backgroundColor: 'rgba(26, 115, 232, 0.16)',
            },
            '&.Mui-focused': {
              backgroundColor: 'rgba(26, 115, 232, 0.16)',
            },
          },
          '&.Mui-focused': {
            backgroundColor: 'rgba(26, 115, 232, 0.08)',
          },
        },
        label: {
          fontSize: '0.875rem',
          fontWeight: 500,
          color: '#202124',
          padding: '4px 0',
        },
        iconContainer: {
          width: 24,
          color: '#5F6368',
        },
        group: {
          marginLeft: 16,
          borderLeft: '1px solid #DADCE0',
          paddingLeft: 8,
        },
      },
    },
    MuiMasonry: {
      styleOverrides: {
        root: {
          margin: 0,
        },
      },
      defaultProps: {
        spacing: 2,
        columns: 3,
      },
    },
    MuiLoadingButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 500,
          borderRadius: 4,
          '&.Mui-disabled': {
            backgroundColor: 'rgba(26, 115, 232, 0.12)',
            color: 'rgba(26, 115, 232, 0.38)',
          },
        },
        loadingIndicator: {
          color: '#1A73E8',
        },
        loadingIndicatorStart: {
          left: 14,
        },
        loadingIndicatorEnd: {
          right: 14,
        },
        loadingIndicatorCenter: {
          color: 'inherit',
        },
      },
      defaultProps: {
        variant: 'contained',
        disableElevation: true,
        loadingPosition: 'start',
      },
    },
    MuiTabList: {
      styleOverrides: {
        root: {
          minHeight: 48,
        },
        indicator: {
          height: 3,
          backgroundColor: '#1A73E8',
        },
      },
    },
    MuiTabPanel: {
      styleOverrides: {
        root: {
          padding: 24,
        },
      },
    },
    MuiSpeedDial: {
      styleOverrides: {
        root: {
          position: 'fixed',
          bottom: 24,
          right: 24,
        },
        fab: {
          backgroundColor: '#1A73E8',
          color: '#FFFFFF',
          boxShadow: '0 1px 3px 0 rgba(60,64,67,0.3), 0 4px 8px 3px rgba(60,64,67,0.15)',
          '&:hover': {
            backgroundColor: '#1765CC',
          },
        },
        actions: {
          paddingBottom: 8,
        },
        actionsClosed: {
          height: 0,
        },
      },
      defaultProps: {
        direction: 'up',
        ariaLabel: 'Speed Dial',
      },
    },
    MuiSpeedDialAction: {
      styleOverrides: {
        fab: {
          backgroundColor: '#FFFFFF',
          color: '#5F6368',
          boxShadow: '0 1px 2px 0 rgba(60,64,67,0.3), 0 1px 3px 1px rgba(60,64,67,0.15)',
          '&:hover': {
            backgroundColor: '#F1F3F4',
          },
        },
        staticTooltip: {
          whiteSpace: 'nowrap',
        },
        staticTooltipClosed: {
          opacity: 0,
        },
        staticTooltipLabel: {
          backgroundColor: '#3C4043',
          color: '#FFFFFF',
          fontSize: '0.75rem',
          fontWeight: 500,
          padding: '4px 8px',
          borderRadius: 4,
          boxShadow: '0 1px 3px 0 rgba(60,64,67,0.3)',
        },
      },
      defaultProps: {
        FabProps: {
          size: 'small',
        },
      },
    },
    MuiSpeedDialIcon: {
      styleOverrides: {
        root: {
          height: 24,
        },
        icon: {
          fontSize: 24,
          transition: 'transform 0.2s ease-in-out, opacity 0.2s ease-in-out',
        },
        iconOpen: {
          transform: 'rotate(45deg)',
        },
        iconWithOpenIconOpen: {
          opacity: 0,
        },
        openIcon: {
          position: 'absolute',
          fontSize: 24,
          transition: 'transform 0.2s ease-in-out, opacity 0.2s ease-in-out',
        },
        openIconOpen: {
          transform: 'rotate(0deg)',
          opacity: 1,
        },
      },
    },
    MuiToggleButtonGroup: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          border: '1px solid #DADCE0',
          borderRadius: 4,
        },
        grouped: {
          margin: 0,
          border: 0,
          borderRadius: 0,
          '&:not(:first-of-type)': {
            borderLeft: '1px solid #DADCE0',
            marginLeft: 0,
          },
          '&:first-of-type': {
            borderTopLeftRadius: 4,
            borderBottomLeftRadius: 4,
          },
          '&:last-of-type': {
            borderTopRightRadius: 4,
            borderBottomRightRadius: 4,
          },
        },
        groupedHorizontal: {
          '&:not(:first-of-type)': {
            borderLeft: '1px solid #DADCE0',
          },
        },
        groupedVertical: {
          '&:not(:first-of-type)': {
            borderTop: '1px solid #DADCE0',
          },
        },
      },
      defaultProps: {
        exclusive: false,
        size: 'medium',
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          color: '#5F6368',
          textTransform: 'none',
          fontWeight: 500,
          fontSize: '0.875rem',
          padding: '8px 16px',
          border: 'none',
          '&:hover': {
            backgroundColor: 'rgba(60, 64, 67, 0.04)',
          },
          '&.Mui-selected': {
            backgroundColor: 'rgba(26, 115, 232, 0.12)',
            color: '#1A73E8',
            '&:hover': {
              backgroundColor: 'rgba(26, 115, 232, 0.16)',
            },
          },
          '&.Mui-disabled': {
            color: 'rgba(95, 99, 104, 0.38)',
          },
        },
        sizeSmall: {
          padding: '4px 10px',
          fontSize: '0.8125rem',
        },
        sizeLarge: {
          padding: '12px 24px',
          fontSize: '0.9375rem',
        },
        primary: {
          '&.Mui-selected': {
            backgroundColor: 'rgba(26, 115, 232, 0.12)',
            color: '#1A73E8',
          },
        },
        secondary: {
          '&.Mui-selected': {
            backgroundColor: 'rgba(255, 202, 40, 0.16)',
            color: '#F57C00',
          },
        },
        standard: {
          border: 'none',
        },
      },
      defaultProps: {
        disableRipple: false,
      },
    },
    // Data Grid Components (MUI X)
    MuiDataGrid: {
      styleOverrides: {
        root: {
          border: '1px solid #DADCE0',
          borderRadius: 8,
          backgroundColor: '#FFFFFF',
          '& .MuiDataGrid-main': {
            overflow: 'hidden',
          },
        },
        columnHeaders: {
          backgroundColor: '#F8F9FA',
          borderBottom: '1px solid #DADCE0',
          minHeight: '48px !important',
          maxHeight: '48px !important',
        },
        columnHeader: {
          padding: '0 16px',
          '&:focus': {
            outline: 'none',
          },
          '&:focus-within': {
            outline: 'none',
          },
        },
        columnHeaderTitle: {
          fontWeight: 600,
          fontSize: '0.75rem',
          color: '#5F6368',
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
        },
        columnHeaderTitleContainer: {
          padding: 0,
        },
        columnSeparator: {
          color: '#DADCE0',
          '&:hover': {
            color: '#1A73E8',
          },
        },
        sortIcon: {
          color: '#5F6368',
          fontSize: '1rem',
        },
        menuIcon: {
          width: 'auto',
          visibility: 'visible',
        },
        menuIconButton: {
          padding: 4,
          color: '#5F6368',
          '&:hover': {
            backgroundColor: 'rgba(60, 64, 67, 0.08)',
          },
        },
        iconButtonContainer: {
          visibility: 'visible',
        },
        row: {
          '&:hover': {
            backgroundColor: 'rgba(60, 64, 67, 0.04)',
          },
          '&.Mui-selected': {
            backgroundColor: 'rgba(26, 115, 232, 0.08)',
            '&:hover': {
              backgroundColor: 'rgba(26, 115, 232, 0.12)',
            },
          },
          '&:nth-of-type(even)': {
            backgroundColor: '#FAFAFA',
            '&:hover': {
              backgroundColor: 'rgba(60, 64, 67, 0.06)',
            },
            '&.Mui-selected': {
              backgroundColor: 'rgba(26, 115, 232, 0.08)',
            },
          },
        },
        cell: {
          borderBottom: '1px solid #E8EAED',
          padding: '0 16px',
          fontSize: '0.875rem',
          color: '#202124',
          '&:focus': {
            outline: 'none',
          },
          '&:focus-within': {
            outline: '2px solid #1A73E8',
            outlineOffset: -2,
          },
        },
        cellContent: {
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        },
        cellCheckbox: {
          padding: '0 8px',
        },
        footerContainer: {
          borderTop: '1px solid #DADCE0',
          backgroundColor: '#F8F9FA',
          minHeight: 52,
        },
        toolbarContainer: {
          padding: '8px 16px',
          backgroundColor: '#FFFFFF',
          borderBottom: '1px solid #DADCE0',
          gap: 8,
        },
        filterForm: {
          padding: 16,
          gap: 8,
        },
        filterFormDeleteIcon: {
          color: '#5F6368',
          '&:hover': {
            color: '#EA4335',
          },
        },
        filterFormLogicOperatorInput: {
          marginRight: 8,
        },
        filterFormColumnInput: {
          marginRight: 8,
        },
        filterFormOperatorInput: {
          marginRight: 8,
        },
        filterFormValueInput: {
          width: 200,
        },
        panelWrapper: {
          maxHeight: 400,
        },
        panelHeader: {
          padding: '8px 16px',
          borderBottom: '1px solid #DADCE0',
        },
        panelContent: {
          padding: 8,
        },
        panelFooter: {
          padding: '8px 16px',
          borderTop: '1px solid #DADCE0',
        },
        paper: {
          boxShadow: '0 2px 6px 2px rgba(60,64,67,0.15)',
          borderRadius: 8,
        },
        menu: {
          '& .MuiPaper-root': {
            boxShadow: '0 2px 6px 2px rgba(60,64,67,0.15)',
            borderRadius: 8,
          },
        },
        menuList: {
          padding: '8px 0',
        },
        columnsPanelRow: {
          padding: '4px 16px',
        },
        checkboxInput: {
          color: '#5F6368',
          '&.Mui-checked': {
            color: '#1A73E8',
          },
        },
        selectedRowCount: {
          color: '#5F6368',
          fontSize: '0.875rem',
          fontWeight: 500,
        },
        virtualScroller: {
          backgroundColor: '#FFFFFF',
        },
        virtualScrollerContent: {
          backgroundColor: 'inherit',
        },
        virtualScrollerRenderZone: {
          backgroundColor: 'inherit',
        },
        overlayWrapper: {
          minHeight: 200,
        },
        overlay: {
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
        },
        pinnedColumns: {
          boxShadow: '2px 0 4px -2px rgba(60,64,67,0.3)',
        },
        pinnedColumnHeaders: {
          boxShadow: '2px 0 4px -2px rgba(60,64,67,0.3)',
        },
        detailPanel: {
          backgroundColor: '#F8F9FA',
          borderBottom: '1px solid #DADCE0',
        },
        detailPanelToggleCell: {
          padding: '0 8px',
        },
        groupingCriteriaCell: {
          fontWeight: 600,
        },
        groupingCriteriaCellToggle: {
          marginRight: 8,
        },
        treeDataGroupingCell: {
          fontWeight: 500,
        },
        treeDataGroupingCellToggle: {
          marginRight: 4,
        },
        aggregationColumnHeader: {
          '& .MuiDataGrid-aggregationColumnHeaderLabel': {
            fontSize: '0.625rem',
            color: '#5F6368',
            textTransform: 'uppercase',
          },
        },
        editInputCell: {
          '& input': {
            padding: '8px 12px',
            fontSize: '0.875rem',
          },
        },
        editBooleanCell: {
          '& .MuiCheckbox-root': {
            color: '#5F6368',
          },
        },
      },
      defaultProps: {
        density: 'standard',
        disableColumnMenu: false,
        disableColumnFilter: false,
        disableColumnSelector: false,
        disableDensitySelector: false,
        showCellVerticalBorder: false,
        showColumnVerticalBorder: false,
        rowHeight: 52,
        headerHeight: 48,
        checkboxSelection: false,
        disableRowSelectionOnClick: false,
        pageSizeOptions: [10, 25, 50, 100],
        initialState: {
          pagination: {
            paginationModel: {
              pageSize: 25,
            },
          },
        },
      },
    },
    // Date Picker Components (MUI X)
    MuiDatePicker: {
      styleOverrides: {
        root: {},
      },
      defaultProps: {
        format: 'MM/dd/yyyy',
        slotProps: {
          textField: {
            variant: 'outlined',
            size: 'medium',
          },
        },
      },
    },
    MuiDateTimePicker: {
      defaultProps: {
        format: 'MM/dd/yyyy hh:mm a',
        slotProps: {
          textField: {
            variant: 'outlined',
            size: 'medium',
          },
        },
      },
    },
    MuiTimePicker: {
      defaultProps: {
        format: 'hh:mm a',
        slotProps: {
          textField: {
            variant: 'outlined',
            size: 'medium',
          },
        },
      },
    },
    MuiDateRangePicker: {
      defaultProps: {
        format: 'MM/dd/yyyy',
        slotProps: {
          textField: {
            variant: 'outlined',
            size: 'medium',
          },
        },
      },
    },
    MuiDateCalendar: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          borderRadius: 8,
          maxHeight: 336,
        },
        viewTransitionContainer: {
          overflow: 'hidden',
        },
      },
    },
    MuiPickersCalendarHeader: {
      styleOverrides: {
        root: {
          paddingLeft: 16,
          paddingRight: 8,
          marginTop: 8,
          marginBottom: 8,
        },
        label: {
          fontSize: '0.875rem',
          fontWeight: 600,
          color: '#202124',
        },
        labelContainer: {
          overflow: 'hidden',
        },
        switchViewButton: {
          padding: 4,
          color: '#5F6368',
          '&:hover': {
            backgroundColor: 'rgba(60, 64, 67, 0.08)',
          },
        },
        switchViewIcon: {
          fontSize: '1.25rem',
        },
      },
    },
    MuiDayCalendar: {
      styleOverrides: {
        root: {},
        header: {
          justifyContent: 'space-around',
        },
        weekDayLabel: {
          width: 36,
          height: 36,
          fontSize: '0.75rem',
          fontWeight: 600,
          color: '#5F6368',
        },
        weekContainer: {
          justifyContent: 'space-around',
          margin: '2px 0',
        },
        slideTransition: {
          minHeight: 240,
        },
        monthContainer: {},
        weekNumberLabel: {
          fontSize: '0.75rem',
          color: '#9AA0A6',
        },
        weekNumber: {
          fontSize: '0.75rem',
          color: '#9AA0A6',
        },
      },
    },
    MuiPickersDay: {
      styleOverrides: {
        root: {
          width: 36,
          height: 36,
          fontSize: '0.875rem',
          fontWeight: 400,
          color: '#202124',
          borderRadius: '50%',
          '&:hover': {
            backgroundColor: 'rgba(60, 64, 67, 0.08)',
          },
          '&.Mui-selected': {
            backgroundColor: '#1A73E8',
            color: '#FFFFFF',
            fontWeight: 500,
            '&:hover': {
              backgroundColor: '#1765CC',
            },
            '&:focus': {
              backgroundColor: '#1A73E8',
            },
          },
          '&.Mui-disabled': {
            color: 'rgba(32, 33, 36, 0.38)',
          },
          '&:focus': {
            backgroundColor: 'rgba(26, 115, 232, 0.12)',
          },
        },
        dayWithMargin: {
          margin: '0 2px',
        },
        dayOutsideMonth: {
          color: '#9AA0A6',
        },
        hiddenDaySpacingFiller: {
          visibility: 'hidden',
        },
        today: {
          border: '1px solid #1A73E8',
          '&:not(.Mui-selected)': {
            backgroundColor: 'transparent',
          },
        },
      },
    },
    MuiPickersMonth: {
      styleOverrides: {
        root: {},
        monthButton: {
          fontSize: '0.875rem',
          fontWeight: 400,
          color: '#202124',
          borderRadius: 16,
          height: 36,
          width: 72,
          '&:hover': {
            backgroundColor: 'rgba(60, 64, 67, 0.08)',
          },
          '&.Mui-selected': {
            backgroundColor: '#1A73E8',
            color: '#FFFFFF',
          },
          '&.Mui-disabled': {
            color: 'rgba(32, 33, 36, 0.38)',
          },
        },
      },
    },
    MuiPickersYear: {
      styleOverrides: {
        root: {},
        yearButton: {
          fontSize: '0.875rem',
          fontWeight: 400,
          color: '#202124',
          borderRadius: 16,
          height: 36,
          width: 72,
          '&:hover': {
            backgroundColor: 'rgba(60, 64, 67, 0.08)',
          },
          '&.Mui-selected': {
            backgroundColor: '#1A73E8',
            color: '#FFFFFF',
          },
          '&.Mui-disabled': {
            color: 'rgba(32, 33, 36, 0.38)',
          },
        },
      },
    },
    MuiYearCalendar: {
      styleOverrides: {
        root: {
          maxHeight: 280,
          padding: '0 8px',
        },
      },
    },
    MuiMonthCalendar: {
      styleOverrides: {
        root: {
          padding: '0 8px',
        },
      },
    },
    MuiPickersPopper: {
      styleOverrides: {
        paper: {
          boxShadow: '0 2px 6px 2px rgba(60,64,67,0.15)',
          borderRadius: 8,
        },
      },
    },
    MuiPickersArrowSwitcher: {
      styleOverrides: {
        root: {},
        spacer: {
          width: 8,
        },
        button: {
          padding: 4,
          color: '#5F6368',
          '&:hover': {
            backgroundColor: 'rgba(60, 64, 67, 0.08)',
          },
          '&.Mui-disabled': {
            color: 'rgba(95, 99, 104, 0.38)',
          },
        },
      },
    },
    MuiClockPointer: {
      styleOverrides: {
        root: {
          backgroundColor: '#1A73E8',
        },
        thumb: {
          backgroundColor: '#1A73E8',
          border: '16px solid #1A73E8',
        },
        noPoint: {
          backgroundColor: '#1A73E8',
        },
      },
    },
    MuiClock: {
      styleOverrides: {
        root: {
          position: 'relative',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        },
        clock: {
          backgroundColor: '#F8F9FA',
        },
        pin: {
          backgroundColor: '#1A73E8',
        },
        amButton: {
          '&.Mui-selected': {
            backgroundColor: '#1A73E8',
            color: '#FFFFFF',
          },
        },
        pmButton: {
          '&.Mui-selected': {
            backgroundColor: '#1A73E8',
            color: '#FFFFFF',
          },
        },
        meridiemText: {
          fontWeight: 500,
        },
      },
    },
    MuiClockNumber: {
      styleOverrides: {
        root: {
          color: '#202124',
          fontWeight: 400,
          '&.Mui-selected': {
            color: '#FFFFFF',
          },
          '&.Mui-disabled': {
            color: 'rgba(32, 33, 36, 0.38)',
          },
        },
      },
    },
    MuiTimeClock: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          borderRadius: 8,
        },
        arrowSwitcher: {
          position: 'absolute',
          right: 12,
          top: 8,
        },
      },
    },
    MuiPickersToolbar: {
      styleOverrides: {
        root: {
          backgroundColor: '#1A73E8',
          color: '#FFFFFF',
          padding: '16px 24px',
        },
        content: {
          alignItems: 'flex-start',
        },
      },
    },
    MuiPickersToolbarButton: {
      styleOverrides: {
        root: {
          color: 'rgba(255, 255, 255, 0.7)',
          '&.Mui-selected': {
            color: '#FFFFFF',
          },
        },
      },
    },
    MuiPickersToolbarText: {
      styleOverrides: {
        root: {
          color: 'rgba(255, 255, 255, 0.7)',
          '&.Mui-selected': {
            color: '#FFFFFF',
          },
        },
      },
    },
    MuiDatePickerToolbar: {
      styleOverrides: {
        root: {
          backgroundColor: '#1A73E8',
          padding: '16px 24px',
        },
        title: {
          color: '#FFFFFF',
          fontSize: '2rem',
          fontWeight: 400,
        },
      },
    },
    MuiDateTimePickerToolbar: {
      styleOverrides: {
        root: {
          backgroundColor: '#1A73E8',
          padding: '16px 24px',
        },
        dateContainer: {
          alignItems: 'flex-start',
        },
        timeContainer: {
          alignItems: 'flex-start',
        },
        separator: {
          color: 'rgba(255, 255, 255, 0.7)',
        },
      },
    },
    MuiTimePickerToolbar: {
      styleOverrides: {
        root: {
          backgroundColor: '#1A73E8',
          padding: '16px 24px',
        },
        hourMinuteLabel: {
          alignItems: 'baseline',
        },
        ampmSelection: {
          marginLeft: 16,
        },
        ampmLabel: {
          color: 'rgba(255, 255, 255, 0.7)',
          '&.Mui-selected': {
            color: '#FFFFFF',
          },
        },
        separator: {
          color: '#FFFFFF',
        },
      },
    },
    MuiPickersLayout: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          borderRadius: 8,
          overflow: 'hidden',
        },
        landscape: {
          flexDirection: 'row',
        },
        contentWrapper: {
          backgroundColor: '#FFFFFF',
        },
        toolbar: {
          backgroundColor: '#1A73E8',
        },
        actionBar: {
          padding: 8,
          borderTop: '1px solid #DADCE0',
        },
        shortcuts: {
          padding: '8px 0',
          borderRight: '1px solid #DADCE0',
        },
        tabs: {
          backgroundColor: '#1A73E8',
        },
      },
    },
    MuiPickersActionBar: {
      styleOverrides: {
        root: {
          padding: '8px 16px',
          justifyContent: 'flex-end',
          gap: 8,
          borderTop: '1px solid #DADCE0',
        },
      },
    },
    MuiPickersShortcuts: {
      styleOverrides: {
        root: {
          padding: 0,
          '& .MuiList-root': {
            padding: '8px 0',
          },
          '& .MuiListItem-root': {
            padding: '4px 16px',
          },
        },
      },
    },
    MuiMultiSectionDigitalClock: {
      styleOverrides: {
        root: {
          display: 'flex',
          borderBottom: '1px solid #DADCE0',
        },
      },
    },
    MuiMultiSectionDigitalClockSection: {
      styleOverrides: {
        root: {
          padding: '8px 4px',
          maxHeight: 230,
          overflowY: 'auto',
          '&:not(:last-child)': {
            borderRight: '1px solid #DADCE0',
          },
        },
        item: {
          padding: '4px 16px',
          borderRadius: 4,
          color: '#202124',
          fontSize: '0.875rem',
          '&:hover': {
            backgroundColor: 'rgba(60, 64, 67, 0.08)',
          },
          '&.Mui-selected': {
            backgroundColor: '#1A73E8',
            color: '#FFFFFF',
            '&:hover': {
              backgroundColor: '#1765CC',
            },
          },
          '&.Mui-disabled': {
            color: 'rgba(32, 33, 36, 0.38)',
          },
        },
      },
    },
    MuiDigitalClock: {
      styleOverrides: {
        root: {
          maxHeight: 280,
          overflowY: 'auto',
          padding: '8px 0',
        },
        item: {
          padding: '8px 24px',
          borderRadius: 0,
          color: '#202124',
          fontSize: '0.875rem',
          justifyContent: 'center',
          '&:hover': {
            backgroundColor: 'rgba(60, 64, 67, 0.08)',
          },
          '&.Mui-selected': {
            backgroundColor: '#1A73E8',
            color: '#FFFFFF',
            '&:hover': {
              backgroundColor: '#1765CC',
            },
          },
          '&.Mui-disabled': {
            color: 'rgba(32, 33, 36, 0.38)',
          },
        },
      },
    },
    MuiDateRangePickerDay: {
      styleOverrides: {
        root: {},
        rangeIntervalDayHighlight: {
          backgroundColor: 'rgba(26, 115, 232, 0.12)',
        },
        rangeIntervalDayHighlightStart: {
          borderTopLeftRadius: '50%',
          borderBottomLeftRadius: '50%',
        },
        rangeIntervalDayHighlightEnd: {
          borderTopRightRadius: '50%',
          borderBottomRightRadius: '50%',
        },
        rangeIntervalPreview: {
          border: '2px dashed #1A73E8',
        },
        rangeIntervalDayPreview: {
          backgroundColor: 'rgba(26, 115, 232, 0.08)',
        },
        rangeIntervalDayPreviewStart: {
          borderTopLeftRadius: '50%',
          borderBottomLeftRadius: '50%',
        },
        rangeIntervalDayPreviewEnd: {
          borderTopRightRadius: '50%',
          borderBottomRightRadius: '50%',
        },
        day: {
          fontWeight: 400,
          '&.Mui-selected': {
            fontWeight: 500,
          },
        },
        dayOutsideRangeInterval: {
          '&:hover': {
            border: '1px solid #1A73E8',
          },
        },
        dayInsideRangeInterval: {
          color: '#1A73E8',
        },
        notSelectedDate: {
          backgroundColor: 'transparent',
        },
      },
    },
    MuiDateRangeCalendar: {
      styleOverrides: {
        root: {
          display: 'flex',
          flexDirection: 'row',
        },
        monthContainer: {
          '&:not(:last-child)': {
            borderRight: '1px solid #DADCE0',
          },
        },
      },
    },
    // Chart Components (MUI X Charts)
    MuiChartsAxis: {
      styleOverrides: {
        root: {},
        line: {
          stroke: '#DADCE0',
          strokeWidth: 1,
        },
        tick: {
          stroke: '#DADCE0',
          strokeWidth: 1,
        },
        tickLabel: {
          fill: '#5F6368',
          fontSize: '0.75rem',
          fontWeight: 400,
        },
        label: {
          fill: '#202124',
          fontSize: '0.875rem',
          fontWeight: 500,
        },
        directionX: {},
        directionY: {},
        top: {},
        bottom: {},
        left: {},
        right: {},
      },
    },
    MuiChartsAxisHighlight: {
      styleOverrides: {
        root: {
          stroke: '#5F6368',
          strokeDasharray: '4 2',
          strokeWidth: 1,
        },
      },
    },
    MuiChartsGrid: {
      styleOverrides: {
        root: {},
        line: {
          stroke: '#E8EAED',
          strokeWidth: 1,
        },
        horizontalLine: {
          strokeDasharray: '4 2',
        },
        verticalLine: {
          strokeDasharray: '4 2',
        },
      },
    },
    MuiChartsLegend: {
      styleOverrides: {
        root: {
          display: 'flex',
          flexWrap: 'wrap',
          gap: 16,
          padding: '8px 0',
        },
        series: {
          display: 'flex',
          alignItems: 'center',
          gap: 6,
        },
        mark: {
          borderRadius: 2,
        },
        label: {
          fill: '#5F6368',
          fontSize: '0.75rem',
          fontWeight: 500,
        },
        column: {
          flexDirection: 'column',
          alignItems: 'flex-start',
        },
        row: {
          flexDirection: 'row',
          alignItems: 'center',
        },
      },
    },
    MuiChartsTooltip: {
      styleOverrides: {
        root: {},
        paper: {
          backgroundColor: '#3C4043',
          color: '#FFFFFF',
          borderRadius: 4,
          boxShadow: '0 1px 3px 0 rgba(60,64,67,0.3)',
        },
        table: {
          borderSpacing: 0,
        },
        row: {
          '& td': {
            padding: '4px 8px',
          },
        },
        cell: {
          fontSize: '0.75rem',
          fontWeight: 400,
          color: '#FFFFFF',
        },
        mark: {
          width: 8,
          height: 8,
          borderRadius: 2,
        },
        labelCell: {
          fontWeight: 500,
        },
        valueCell: {
          fontWeight: 400,
          textAlign: 'right',
        },
      },
    },
    MuiBarChart: {
      defaultProps: {
        margin: { top: 20, right: 20, bottom: 30, left: 40 },
      },
    },
    MuiLineChart: {
      defaultProps: {
        margin: { top: 20, right: 20, bottom: 30, left: 40 },
      },
    },
    MuiAreaChart: {
      defaultProps: {
        margin: { top: 20, right: 20, bottom: 30, left: 40 },
      },
    },
    MuiScatterChart: {
      defaultProps: {
        margin: { top: 20, right: 20, bottom: 30, left: 40 },
      },
    },
    MuiPieChart: {
      defaultProps: {
        margin: { top: 20, right: 20, bottom: 20, left: 20 },
      },
    },
    MuiSparkLineChart: {
      defaultProps: {
        margin: { top: 5, right: 5, bottom: 5, left: 5 },
      },
    },
    MuiGauge: {
      styleOverrides: {
        root: {},
        valueArc: {
          fill: '#1A73E8',
        },
        referenceArc: {
          fill: '#E8EAED',
        },
        valueText: {
          fill: '#202124',
          fontSize: '1.5rem',
          fontWeight: 500,
        },
      },
    },
    // Additional Lab Components
    MuiPagination: {
      styleOverrides: {
        root: {
          display: 'flex',
          justifyContent: 'center',
        },
        ul: {
          gap: 4,
        },
        outlined: {
          '& .MuiPaginationItem-root': {
            border: '1px solid #DADCE0',
          },
        },
        text: {
          '& .MuiPaginationItem-root': {
            border: 'none',
          },
        },
      },
      defaultProps: {
        color: 'primary',
        shape: 'rounded',
        variant: 'outlined',
        showFirstButton: true,
        showLastButton: true,
      },
    },
    MuiPaginationItem: {
      styleOverrides: {
        root: {
          minWidth: 36,
          height: 36,
          borderRadius: 4,
          fontSize: '0.875rem',
          fontWeight: 500,
          color: '#5F6368',
          '&:hover': {
            backgroundColor: 'rgba(60, 64, 67, 0.08)',
          },
          '&.Mui-selected': {
            backgroundColor: '#1A73E8',
            color: '#FFFFFF',
            '&:hover': {
              backgroundColor: '#1765CC',
            },
          },
          '&.Mui-disabled': {
            opacity: 0.38,
          },
        },
        outlined: {
          border: '1px solid #DADCE0',
          '&.Mui-selected': {
            border: '1px solid #1A73E8',
          },
        },
        rounded: {
          borderRadius: 4,
        },
        ellipsis: {
          color: '#5F6368',
        },
        icon: {
          fontSize: '1.25rem',
        },
        sizeSmall: {
          minWidth: 28,
          height: 28,
          fontSize: '0.8125rem',
        },
        sizeLarge: {
          minWidth: 44,
          height: 44,
          fontSize: '0.9375rem',
        },
        text: {
          '&.Mui-selected': {
            backgroundColor: 'rgba(26, 115, 232, 0.12)',
            color: '#1A73E8',
          },
        },
        textPrimary: {
          '&.Mui-selected': {
            backgroundColor: 'rgba(26, 115, 232, 0.12)',
            color: '#1A73E8',
          },
        },
        textSecondary: {
          '&.Mui-selected': {
            backgroundColor: 'rgba(255, 202, 40, 0.16)',
            color: '#F57C00',
          },
        },
        outlinedPrimary: {
          '&.Mui-selected': {
            border: '1px solid #1A73E8',
          },
        },
        outlinedSecondary: {
          '&.Mui-selected': {
            border: '1px solid #FFCA28',
            backgroundColor: 'rgba(255, 202, 40, 0.16)',
            color: '#F57C00',
          },
        },
        firstLast: {},
        previousNext: {},
        page: {},
      },
    },
    MuiTablePagination: {
      styleOverrides: {
        root: {
          color: '#5F6368',
          overflow: 'visible',
        },
        toolbar: {
          minHeight: 52,
          paddingLeft: 16,
          paddingRight: 16,
        },
        spacer: {
          flex: '1 1 100%',
        },
        selectLabel: {
          fontSize: '0.875rem',
          fontWeight: 400,
        },
        displayedRows: {
          fontSize: '0.875rem',
          fontWeight: 400,
        },
        select: {
          paddingLeft: 8,
          paddingRight: 24,
          textAlign: 'right',
          textAlignLast: 'right',
        },
        selectIcon: {
          top: 'calc(50% - 12px)',
          color: '#5F6368',
        },
        input: {
          marginLeft: 8,
          marginRight: 32,
        },
        menuItem: {
          fontSize: '0.875rem',
        },
        actions: {
          marginLeft: 20,
          '& .MuiIconButton-root': {
            padding: 8,
            color: '#5F6368',
            '&:hover': {
              backgroundColor: 'rgba(60, 64, 67, 0.08)',
            },
            '&.Mui-disabled': {
              color: 'rgba(95, 99, 104, 0.38)',
            },
          },
        },
      },
    },
    MuiSkeleton: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(32, 33, 36, 0.11)',
        },
        text: {
          borderRadius: 4,
          transform: 'scale(1, 0.8)',
        },
        rectangular: {
          borderRadius: 0,
        },
        rounded: {
          borderRadius: 4,
        },
        circular: {
          borderRadius: '50%',
        },
        pulse: {
          animation: 'MuiSkeleton-keyframes-pulse 1.5s ease-in-out 0.5s infinite',
        },
        wave: {
          '&::after': {
            background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.5), transparent)',
          },
        },
        withChildren: {
          '& > *': {
            visibility: 'hidden',
          },
        },
        fitContent: {
          maxWidth: 'fit-content',
        },
        heightAuto: {
          height: 'auto',
        },
      },
      defaultProps: {
        animation: 'pulse',
      },
    },
    MuiUseMediaQuery: {
      defaultProps: {
        noSsr: false,
      },
    },
    // Global overrides for better Firebase-like appearance
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
          boxSizing: 'border-box',
        },
        '*, *::before, *::after': {
          boxSizing: 'inherit',
        },
        body: {
          margin: 0,
          padding: 0,
          backgroundColor: '#FFFFFF',
          color: '#202124',
          fontFamily: '"Google Sans", "Roboto", "Helvetica", "Arial", sans-serif',
          fontSize: '0.875rem',
          lineHeight: 1.5,
          letterSpacing: '0.01071em',
        },
        'strong, b': {
          fontWeight: 600,
        },
        a: {
          color: '#1A73E8',
          textDecoration: 'none',
          '&:hover': {
            textDecoration: 'underline',
          },
        },
        'code, pre': {
          fontFamily: '"Roboto Mono", "Consolas", "Monaco", monospace',
          fontSize: '0.875em',
        },
        code: {
          padding: '2px 6px',
          backgroundColor: '#F1F3F4',
          borderRadius: 4,
          color: '#202124',
        },
        pre: {
          padding: 16,
          backgroundColor: '#F8F9FA',
          borderRadius: 8,
          overflow: 'auto',
          border: '1px solid #DADCE0',
        },
        '::selection': {
          backgroundColor: 'rgba(26, 115, 232, 0.3)',
        },
        '::-webkit-scrollbar': {
          width: 8,
          height: 8,
        },
        '::-webkit-scrollbar-track': {
          backgroundColor: '#F1F3F4',
        },
        '::-webkit-scrollbar-thumb': {
          backgroundColor: '#DADCE0',
          borderRadius: 4,
          '&:hover': {
            backgroundColor: '#BDC1C6',
          },
        },
        '::-webkit-scrollbar-corner': {
          backgroundColor: '#F1F3F4',
        },
      },
    }
  }
};
  


const opusTheme = createTheme(firebaseThemeOptions);
export default opusTheme;