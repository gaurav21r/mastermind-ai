// firebaseTheme.ts
import { createTheme, responsiveFontSizes, ThemeOptions } from '@mui/material/styles';
import { Shadows } from '@mui/material/styles/shadows';

// ============================================================================
// TYPE AUGMENTATION
// ============================================================================
declare module '@mui/material/styles' {
  interface Palette {
    firebase: {
      yellow: string;
      orange: string;
      red: string;
      green: string;
      pink: string;
      blue: string;
      gray: string;
    };
  }

  interface PaletteOptions {
    firebase?: {
      yellow?: string;
      orange?: string;
      red?: string;
      green?: string;
      pink?: string;
      blue?: string;
      gray?: string;
    };
  }
}

// ============================================================================
// PALETTE CONFIGURATION
// ============================================================================
const firebasePalette = {
  mode: 'light' as const,
  primary: {
    main: '#FF9100',
    light: '#FFB74D',
    dark: '#F57C00',
    contrastText: '#FFFFFF',
  },
  secondary: {
    main: '#4285F4',
    light: '#80B3FF',
    dark: '#2962FF',
    contrastText: '#FFFFFF',
  },
  success: {
    main: '#34A853',
    light: '#81C784',
    dark: '#2E7D32',
    contrastText: '#FFFFFF',
  },
  warning: {
    main: '#FFC400',
    light: '#FFD54F',
    dark: '#FFA000',
    contrastText: '#212121',
  },
  error: {
    main: '#DD2C00',
    light: '#FF6E40',
    dark: '#BF360C',
    contrastText: '#FFFFFF',
  },
  info: {
    main: '#4285F4',
    light: '#64B5F6',
    dark: '#1976D2',
    contrastText: '#FFFFFF',
  },
  background: {
    default: '#F5F5F5',
    paper: '#FFFFFF',
  },
  text: {
    primary: '#212121',
    secondary: '#757575',
    disabled: '#BDBDBD',
  },
  divider: '#E0E0E0',
  action: {
    active: '#FF9100',
    hover: 'rgba(255, 145, 0, 0.08)',
    selected: 'rgba(255, 145, 0, 0.16)',
    disabled: 'rgba(0, 0, 0, 0.26)',
    disabledBackground: 'rgba(0, 0, 0, 0.12)',
    focus: 'rgba(255, 145, 0, 0.12)',
  },
  firebase: {
    yellow: '#FFC400',
    orange: '#FF9100',
    red: '#DD2C00',
    green: '#C6FF00',
    pink: '#FDADEE',
    blue: '#4285F4',
    gray: '#ECEFF1',
  },
};

// ============================================================================
// TYPOGRAPHY CONFIGURATION
// ============================================================================
const firebaseTypography = {
  fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  fontSize: 14,
  fontWeightLight: 300,
  fontWeightRegular: 400,
  fontWeightMedium: 500,
  fontWeightBold: 700,
  h1: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    fontWeight: 300,
    fontSize: '3rem',
    lineHeight: 1.167,
    letterSpacing: '-0.01562em',
  },
  h2: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    fontWeight: 300,
    fontSize: '2.5rem',
    lineHeight: 1.2,
    letterSpacing: '-0.00833em',
  },
  h3: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    fontWeight: 400,
    fontSize: '2rem',
    lineHeight: 1.167,
    letterSpacing: '0em',
  },
  h4: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    fontWeight: 400,
    fontSize: '1.75rem',
    lineHeight: 1.235,
    letterSpacing: '0.00735em',
  },
  h5: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    fontWeight: 500,
    fontSize: '1.5rem',
    lineHeight: 1.334,
    letterSpacing: '0em',
  },
  h6: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    fontWeight: 500,
    fontSize: '1.25rem',
    lineHeight: 1.6,
    letterSpacing: '0.0075em',
  },
  subtitle1: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    fontWeight: 400,
    fontSize: '1rem',
    lineHeight: 1.75,
    letterSpacing: '0.00938em',
  },
  subtitle2: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    fontWeight: 500,
    fontSize: '0.875rem',
    lineHeight: 1.57,
    letterSpacing: '0.00714em',
  },
  body1: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    fontWeight: 400,
    fontSize: '1rem',
    lineHeight: 1.5,
    letterSpacing: '0.00938em',
  },
  body2: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    fontWeight: 400,
    fontSize: '0.875rem',
    lineHeight: 1.43,
    letterSpacing: '0.01071em',
  },
  button: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    fontWeight: 500,
    fontSize: '0.875rem',
    lineHeight: 1.75,
    letterSpacing: '0.02857em',
    textTransform: 'none' as const,
  },
  caption: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    fontWeight: 400,
    fontSize: '0.75rem',
    lineHeight: 1.66,
    letterSpacing: '0.03333em',
  },
  overline: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    fontWeight: 400,
    fontSize: '0.75rem',
    lineHeight: 2.66,
    letterSpacing: '0.08333em',
    textTransform: 'uppercase' as const,
  },
};

// ============================================================================
// SHAPE & SHADOWS
// ============================================================================
const firebaseShape = {
  borderRadius: 4,
};

const firebaseShadows: Shadows = [
  'none',
  '0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)',
  '0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)',
  '0px 3px 3px -2px rgba(0,0,0,0.2),0px 3px 4px 0px rgba(0,0,0,0.14),0px 1px 8px 0px rgba(0,0,0,0.12)',
  '0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)',
  '0px 3px 5px -1px rgba(0,0,0,0.2),0px 5px 8px 0px rgba(0,0,0,0.14),0px 1px 14px 0px rgba(0,0,0,0.12)',
  '0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)',
  '0px 4px 5px -2px rgba(0,0,0,0.2),0px 7px 10px 1px rgba(0,0,0,0.14),0px 2px 16px 1px rgba(0,0,0,0.12)',
  '0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)',
  '0px 5px 6px -3px rgba(0,0,0,0.2),0px 9px 12px 1px rgba(0,0,0,0.14),0px 3px 16px 2px rgba(0,0,0,0.12)',
  '0px 6px 6px -3px rgba(0,0,0,0.2),0px 10px 14px 1px rgba(0,0,0,0.14),0px 4px 18px 3px rgba(0,0,0,0.12)',
  '0px 6px 7px -4px rgba(0,0,0,0.2),0px 11px 15px 1px rgba(0,0,0,0.14),0px 4px 20px 3px rgba(0,0,0,0.12)',
  '0px 7px 8px -4px rgba(0,0,0,0.2),0px 12px 17px 2px rgba(0,0,0,0.14),0px 5px 22px 4px rgba(0,0,0,0.12)',
  '0px 7px 8px -4px rgba(0,0,0,0.2),0px 13px 19px 2px rgba(0,0,0,0.14),0px 5px 24px 4px rgba(0,0,0,0.12)',
  '0px 7px 9px -4px rgba(0,0,0,0.2),0px 14px 21px 2px rgba(0,0,0,0.14),0px 5px 26px 4px rgba(0,0,0,0.12)',
  '0px 8px 9px -5px rgba(0,0,0,0.2),0px 15px 22px 2px rgba(0,0,0,0.14),0px 6px 28px 5px rgba(0,0,0,0.12)',
  '0px 8px 10px -5px rgba(0,0,0,0.2),0px 16px 24px 2px rgba(0,0,0,0.14),0px 6px 30px 5px rgba(0,0,0,0.12)',
  '0px 8px 11px -5px rgba(0,0,0,0.2),0px 17px 26px 2px rgba(0,0,0,0.14),0px 6px 32px 5px rgba(0,0,0,0.12)',
  '0px 9px 11px -5px rgba(0,0,0,0.2),0px 18px 28px 2px rgba(0,0,0,0.14),0px 7px 34px 6px rgba(0,0,0,0.12)',
  '0px 9px 12px -6px rgba(0,0,0,0.2),0px 19px 29px 2px rgba(0,0,0,0.14),0px 7px 36px 6px rgba(0,0,0,0.12)',
  '0px 10px 13px -6px rgba(0,0,0,0.2),0px 20px 31px 3px rgba(0,0,0,0.14),0px 8px 38px 7px rgba(0,0,0,0.12)',
  '0px 10px 13px -6px rgba(0,0,0,0.2),0px 21px 33px 3px rgba(0,0,0,0.14),0px 8px 40px 7px rgba(0,0,0,0.12)',
  '0px 10px 14px -6px rgba(0,0,0,0.2),0px 22px 35px 3px rgba(0,0,0,0.14),0px 8px 42px 7px rgba(0,0,0,0.12)',
  '0px 11px 14px -7px rgba(0,0,0,0.2),0px 23px 36px 3px rgba(0,0,0,0.14),0px 9px 44px 8px rgba(0,0,0,0.12)',
  '0px 11px 15px -7px rgba(0,0,0,0.2),0px 24px 38px 3px rgba(0,0,0,0.14),0px 9px 46px 8px rgba(0,0,0,0.12)',
];

// ============================================================================
// COMPONENT OVERRIDES
// ============================================================================
const firebaseComponents: ThemeOptions['components'] = {
  // AppBar
  MuiAppBar: {
    defaultProps: {
      elevation: 4,
    },
    styleOverrides: {
      root: ({ theme }) => ({
        backgroundColor: theme.palette.firebase.blue,
        color: theme.palette.common.white,
      }),
      colorPrimary: ({ theme }) => ({
        backgroundColor: theme.palette.firebase.orange,
      }),
      colorSecondary: ({ theme }) => ({
        backgroundColor: theme.palette.firebase.blue,
      }),
    },
  },

  // Button
  MuiButton: {
    defaultProps: {
      disableElevation: false,
    },
    styleOverrides: {
      root: {
        borderRadius: 4,
        textTransform: 'none',
        fontWeight: 500,
        padding: '8px 22px',
        fontSize: '0.875rem',
      },
      contained: ({ theme }) => ({
        boxShadow: theme.shadows[2],
        '&:hover': {
          boxShadow: theme.shadows[4],
        },
      }),
      containedPrimary: ({ theme }) => ({
        backgroundColor: theme.palette.firebase.orange,
        color: theme.palette.common.white,
        '&:hover': {
          backgroundColor: '#F57C00',
        },
      }),
      containedSecondary: ({ theme }) => ({
        backgroundColor: theme.palette.firebase.blue,
        '&:hover': {
          backgroundColor: '#2962FF',
        },
      }),
      outlined: ({ theme }) => ({
        borderWidth: 2,
        '&:hover': {
          borderWidth: 2,
          backgroundColor: theme.palette.action.hover,
        },
      }),
      outlinedPrimary: ({ theme }) => ({
        borderColor: theme.palette.firebase.orange,
        color: theme.palette.firebase.orange,
        '&:hover': {
          borderColor: '#F57C00',
          backgroundColor: 'rgba(255, 145, 0, 0.08)',
        },
      }),
      text: {
        padding: '6px 16px',
      },
    },
  },

  // Fab
  MuiFab: {
    styleOverrides: {
      root: ({ theme }) => ({
        boxShadow: theme.shadows[6],
        '&:hover': {
          boxShadow: theme.shadows[12],
        },
      }),
      primary: ({ theme }) => ({
        backgroundColor: theme.palette.firebase.orange,
        '&:hover': {
          backgroundColor: '#F57C00',
        },
      }),
    },
  },

  // Card
  MuiCard: {
    defaultProps: {
      elevation: 2,
    },
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: 8,
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': {
          boxShadow: theme.shadows[8],
          transform: 'translateY(-2px)',
        },
      }),
    },
  },

  // CardHeader
  MuiCardHeader: {
    styleOverrides: {
      root: {
        padding: '16px 24px',
      },
      title: {
        fontWeight: 500,
        fontSize: '1.25rem',
      },
    },
  },

  // CardContent
  MuiCardContent: {
    styleOverrides: {
      root: {
        padding: '16px 24px',
        '&:last-child': {
          paddingBottom: 24,
        },
      },
    },
  },

  // Paper
  MuiPaper: {
    defaultProps: {
      elevation: 1,
    },
    styleOverrides: {
      rounded: {
        borderRadius: 8,
      },
      elevation1: ({ theme }) => ({
        boxShadow: theme.shadows[1],
      }),
    },
  },

  // Chip
  MuiChip: {
    styleOverrides: {
      root: {
        fontWeight: 500,
        borderRadius: 16,
      },
      colorPrimary: ({ theme }) => ({
        backgroundColor: theme.palette.firebase.orange,
        color: theme.palette.common.white,
      }),
      colorSecondary: ({ theme }) => ({
        backgroundColor: theme.palette.firebase.blue,
        color: theme.palette.common.white,
      }),
      outlined: {
        borderWidth: 2,
      },
      deleteIcon: ({ theme }) => ({
        color: theme.palette.common.white,
        '&:hover': {
          color: theme.palette.grey[200],
        },
      }),
    },
  },

  // TextField / Input
  MuiTextField: {
    defaultProps: {
      variant: 'outlined',
    },
  },

  MuiOutlinedInput: {
    styleOverrides: {
      root: ({ theme }) => ({
        '&:hover .MuiOutlinedInput-notchedOutline': {
          borderColor: theme.palette.firebase.orange,
        },
        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
          borderColor: theme.palette.firebase.blue,
          borderWidth: 2,
        },
      }),
      notchedOutline: {
        borderWidth: 1,
      },
    },
  },

  MuiInputLabel: {
    styleOverrides: {
      root: ({ theme }) => ({
        '&.Mui-focused': {
          color: theme.palette.firebase.blue,
        },
      }),
    },
  },

  MuiFilledInput: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: '4px 4px 0 0',
        backgroundColor: theme.palette.firebase.gray,
        '&:hover': {
          backgroundColor: '#CFD8DC',
        },
        '&.Mui-focused': {
          backgroundColor: theme.palette.firebase.gray,
        },
      }),
    },
  },

  // Select
  MuiSelect: {
    defaultProps: {
      variant: 'outlined',
    },
    styleOverrides: {
      icon: ({ theme }) => ({
        color: theme.palette.firebase.orange,
      }),
    },
  },

  // Checkbox
  MuiCheckbox: {
    styleOverrides: {
      root: ({ theme }) => ({
        color: theme.palette.text.secondary,
        '&.Mui-checked': {
          color: theme.palette.firebase.orange,
        },
      }),
    },
  },

  // Radio
  MuiRadio: {
    styleOverrides: {
      root: ({ theme }) => ({
        color: theme.palette.text.secondary,
        '&.Mui-checked': {
          color: theme.palette.firebase.blue,
        },
      }),
    },
  },

  // Switch
  MuiSwitch: {
    styleOverrides: {
      switchBase: ({ theme }) => ({
        '&.Mui-checked': {
          color: theme.palette.firebase.green,
          '& + .MuiSwitch-track': {
            backgroundColor: theme.palette.firebase.green,
            opacity: 0.5,
          },
        },
      }),
      track: ({ theme }) => ({
        backgroundColor: theme.palette.grey[400],
      }),
    },
  },

  // Slider
  MuiSlider: {
    styleOverrides: {
      root: ({ theme }) => ({
        color: theme.palette.firebase.orange,
      }),
      thumb: {
        width: 20,
        height: 20,
      },
      track: {
        height: 4,
      },
      rail: {
        height: 4,
        opacity: 0.3,
      },
    },
  },

  // Dialog
  MuiDialog: {
    defaultProps: {
      PaperProps: {
        elevation: 24,
      },
    },
    styleOverrides: {
      paper: {
        borderRadius: 8,
      },
    },
  },

  MuiDialogTitle: {
    styleOverrides: {
      root: ({ theme }) => ({
        fontSize: '1.25rem',
        fontWeight: 500,
        color: theme.palette.text.primary,
        padding: '24px 24px 16px',
      }),
    },
  },

  MuiDialogContent: {
    styleOverrides: {
      root: {
        padding: '8px 24px',
      },
    },
  },

  MuiDialogActions: {
    styleOverrides: {
      root: {
        padding: '16px 24px',
      },
    },
  },

  // Drawer
  MuiDrawer: {
    styleOverrides: {
      paper: ({ theme }) => ({
        backgroundColor: theme.palette.background.paper,
        borderRight: `1px solid ${theme.palette.divider}`,
      }),
    },
  },

  // AppBar-specific drawer styling
  MuiToolbar: {
    styleOverrides: {
      root: {
        minHeight: 64,
        '@media (min-width: 600px)': {
          minHeight: 64,
        },
      },
    },
  },

  // Tabs
  MuiTabs: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderBottom: `1px solid ${theme.palette.divider}`,
      }),
      indicator: ({ theme }) => ({
        backgroundColor: theme.palette.firebase.orange,
        height: 3,
      }),
    },
  },

  MuiTab: {
    styleOverrides: {
      root: ({ theme }) => ({
        textTransform: 'none',
        fontWeight: 500,
        fontSize: '0.875rem',
        minWidth: 120,
        '&.Mui-selected': {
          color: theme.palette.firebase.orange,
        },
        '&:hover': {
          color: theme.palette.firebase.orange,
          opacity: 1,
        },
      }),
    },
  },

  // Table
  MuiTableHead: {
    styleOverrides: {
      root: ({ theme }) => ({
        backgroundColor: theme.palette.firebase.gray,
      }),
    },
  },

  MuiTableCell: {
    styleOverrides: {
      head: ({ theme }) => ({
        fontWeight: 500,
        color: theme.palette.text.primary,
        backgroundColor: theme.palette.firebase.gray,
      }),
      root: {
        padding: '16px',
      },
    },
  },

  MuiTableRow: {
    styleOverrides: {
      root: ({ theme }) => ({
        '&:hover': {
          backgroundColor: 'rgba(255, 145, 0, 0.04)',
        },
        '&.Mui-selected': {
          backgroundColor: 'rgba(255, 145, 0, 0.12)',
          '&:hover': {
            backgroundColor: 'rgba(255, 145, 0, 0.16)',
          },
        },
      }),
    },
  },

  // Pagination
  MuiPagination: {
    styleOverrides: {
      root: {
        '& .MuiPaginationItem-root': {
          borderRadius: 4,
        },
      },
    },
  },

  MuiPaginationItem: {
    styleOverrides: {
      root: ({ theme }) => ({
        '&.Mui-selected': {
          backgroundColor: theme.palette.firebase.orange,
          color: theme.palette.common.white,
          '&:hover': {
            backgroundColor: '#F57C00',
          },
        },
      }),
    },
  },

  // Tooltip
  MuiTooltip: {
    styleOverrides: {
      tooltip: ({ theme }) => ({
        backgroundColor: theme.palette.grey[700],
        fontSize: '0.75rem',
        padding: '8px 12px',
        borderRadius: 4,
      }),
      arrow: ({ theme }) => ({
        color: theme.palette.grey[700],
      }),
    },
  },

  // Snackbar / Alert
  MuiAlert: {
    styleOverrides: {
      root: {
        borderRadius: 4,
      },
      standardSuccess: ({ theme }) => ({
        backgroundColor: theme.palette.success.main,
        color: theme.palette.common.white,
      }),
      standardError: ({ theme }) => ({
        backgroundColor: theme.palette.firebase.red,
        color: theme.palette.common.white,
      }),
      standardWarning: ({ theme }) => ({
        backgroundColor: theme.palette.firebase.yellow,
        color: theme.palette.text.primary,
      }),
      standardInfo: ({ theme }) => ({
        backgroundColor: theme.palette.firebase.blue,
        color: theme.palette.common.white,
      }),
    },
  },

  // Badge
  MuiBadge: {
    styleOverrides: {
      badge: ({ theme }) => ({
        backgroundColor: theme.palette.firebase.red,
        color: theme.palette.common.white,
        fontWeight: 500,
      }),
    },
  },

  // Avatar
  MuiAvatar: {
    styleOverrides: {
      root: ({ theme }) => ({
        backgroundColor: theme.palette.firebase.orange,
        color: theme.palette.common.white,
        fontWeight: 500,
      }),
      colorDefault: ({ theme }) => ({
        backgroundColor: theme.palette.firebase.gray,
        color: theme.palette.text.primary,
      }),
    },
  },

  // List
  MuiListItem: {
    styleOverrides: {
      root: ({ theme }) => ({
        '&.Mui-selected': {
          backgroundColor: 'rgba(255, 145, 0, 0.12)',
          '&:hover': {
            backgroundColor: 'rgba(255, 145, 0, 0.16)',
          },
        },
      }),
    },
  },

  MuiListItemButton: {
    styleOverrides: {
      root: ({ theme }) => ({
        '&:hover': {
          backgroundColor: 'rgba(255, 145, 0, 0.08)',
        },
        '&.Mui-selected': {
          backgroundColor: 'rgba(255, 145, 0, 0.12)',
          '&:hover': {
            backgroundColor: 'rgba(255, 145, 0, 0.16)',
          },
        },
      }),
    },
  },

  MuiListItemIcon: {
    styleOverrides: {
      root: ({ theme }) => ({
        color: theme.palette.firebase.orange,
        minWidth: 40,
      }),
    },
  },

  // Stepper
  MuiStepIcon: {
    styleOverrides: {
      root: ({ theme }) => ({
        '&.Mui-active': {
          color: theme.palette.firebase.orange,
        },
        '&.Mui-completed': {
          color: theme.palette.success.main,
        },
      }),
    },
  },

  // Accordion
  MuiAccordion: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: 4,
        '&:before': {
          display: 'none',
        },
        '&.Mui-expanded': {
          margin: '16px 0',
        },
      }),
    },
  },

  MuiAccordionSummary: {
    styleOverrides: {
      root: ({ theme }) => ({
        backgroundColor: theme.palette.firebase.gray,
        '&:hover': {
          backgroundColor: '#CFD8DC',
        },
        '&.Mui-expanded': {
          backgroundColor: theme.palette.firebase.gray,
        },
      }),
      content: {
        fontWeight: 500,
      },
    },
  },

  // Breadcrumbs
  MuiBreadcrumbs: {
    styleOverrides: {
      separator: ({ theme }) => ({
        color: theme.palette.text.secondary,
      }),
    },
  },

  // Link
  MuiLink: {
    styleOverrides: {
      root: ({ theme }) => ({
        color: theme.palette.firebase.blue,
        textDecoration: 'none',
        '&:hover': {
          textDecoration: 'underline',
          color: '#2962FF',
        },
      }),
    },
  },

  // LinearProgress
  MuiLinearProgress: {
    styleOverrides: {
      root: {
        borderRadius: 4,
        height: 6,
      },
      colorPrimary: ({ theme }) => ({
        backgroundColor: theme.palette.firebase.gray,
      }),
      barColorPrimary: ({ theme }) => ({
        backgroundColor: theme.palette.firebase.orange,
      }),
    },
  },

  // CircularProgress
  MuiCircularProgress: {
    styleOverrides: {
      colorPrimary: ({ theme }) => ({
        color: theme.palette.firebase.orange,
      }),
    },
  },

  // Menu
  MuiMenu: {
    styleOverrides: {
      paper: {
        borderRadius: 4,
      },
    },
  },

  MuiMenuItem: {
    styleOverrides: {
      root: ({ theme }) => ({
        '&:hover': {
          backgroundColor: 'rgba(255, 145, 0, 0.08)',
        },
        '&.Mui-selected': {
          backgroundColor: 'rgba(255, 145, 0, 0.12)',
          '&:hover': {
            backgroundColor: 'rgba(255, 145, 0, 0.16)',
          },
        },
      }),
    },
  },

  // Divider
  MuiDivider: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderColor: theme.palette.divider,
      }),
    },
  },
};

// ============================================================================
// CREATE THEME
// ============================================================================
const baseTheme = createTheme({
  palette: firebasePalette,
  typography: firebaseTypography,
  shape: firebaseShape,
  shadows: firebaseShadows,
  components: firebaseComponents,
});

// Apply responsive font sizes
export const grokTheme = responsiveFontSizes(baseTheme);

// Export default
export default grokTheme;
