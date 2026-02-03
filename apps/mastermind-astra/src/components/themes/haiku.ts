import { createTheme } from '@mui/material/styles';

// Firebase-inspired color palette from the images
const firebaseColors = {
  primary: '#1976D2',        // Bright Google Blue
  primaryDark: '#0D47A1',    // Deep Blue
  primaryLight: '#42A5F5',   // Light Blue
  secondary: '#FFA500',      // Orange/Amber from feature cards
  accent: '#00BCD4',         // Cyan accent
  success: '#4CAF50',        // Green
  warning: '#FF9800',        // Orange
  error: '#F44336',          // Red
  info: '#2196F3',           // Info Blue
  white: '#FFFFFF',
  lightGrey: '#F5F5F5',
  mediumGrey: '#E0E0E0',
  darkGrey: '#424242',
  textPrimary: '#212121',
  textSecondary: '#757575',
  divider: '#BDBDBD',
};

const haikuTheme = createTheme({
  palette: {
    primary: {
      main: firebaseColors.primary,
      light: firebaseColors.primaryLight,
      dark: firebaseColors.primaryDark,
      contrastText: '#fff',
    },
    secondary: {
      main: firebaseColors.secondary,
      light: '#FFB74D',
      dark: '#F57C00',
      contrastText: '#fff',
    },
    success: {
      main: firebaseColors.success,
      light: '#81C784',
      dark: '#388E3C',
      contrastText: '#fff',
    },
    warning: {
      main: firebaseColors.warning,
      light: '#FFB74D',
      dark: '#F57C00',
      contrastText: '#fff',
    },
    error: {
      main: firebaseColors.error,
      light: '#EF5350',
      dark: '#C62828',
      contrastText: '#fff',
    },
    info: {
      main: firebaseColors.info,
      light: '#64B5F6',
      dark: '#1565C0',
      contrastText: '#fff',
    },
    background: {
      default: firebaseColors.white,
      paper: firebaseColors.lightGrey,
    },
    text: {
      primary: firebaseColors.textPrimary,
      secondary: firebaseColors.textSecondary,
      disabled: '#BDBDBD',
    },
    divider: firebaseColors.divider,
  },

  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    fontSize: 14,
    fontWeightLight: 300,
    fontWeightRegular: 400,
    fontWeightMedium: 500,
    fontWeightBold: 700,
    h1: {
      fontSize: '6rem',
      fontWeight: 700,
      letterSpacing: '-0.015625em',
      lineHeight: '7rem',
    },
    h2: {
      fontSize: '3.75rem',
      fontWeight: 700,
      letterSpacing: '0em',
      lineHeight: '4.5rem',
    },
    h3: {
      fontSize: '3rem',
      fontWeight: 700,
      letterSpacing: '0.0125em',
      lineHeight: '3.5rem',
    },
    h4: {
      fontSize: '2.125rem',
      fontWeight: 700,
      letterSpacing: '0.0125em',
      lineHeight: '2.5rem',
    },
    h5: {
      fontSize: '1.5rem',
      fontWeight: 700,
      letterSpacing: '0em',
      lineHeight: '2rem',
    },
    h6: {
      fontSize: '1.25rem',
      fontWeight: 700,
      letterSpacing: '0.0125em',
      lineHeight: '1.75rem',
    },
    subtitle1: {
      fontSize: '1rem',
      fontWeight: 500,
      letterSpacing: '0.009375em',
      lineHeight: '1.75rem',
    },
    subtitle2: {
      fontSize: '0.875rem',
      fontWeight: 500,
      letterSpacing: '0.0071428571em',
      lineHeight: '1.375rem',
    },
    body1: {
      fontSize: '1rem',
      fontWeight: 400,
      letterSpacing: '0.03125em',
      lineHeight: '1.5rem',
    },
    body2: {
      fontSize: '0.875rem',
      fontWeight: 400,
      letterSpacing: '0.0178571429em',
      lineHeight: '1.25rem',
    },
    button: {
      fontSize: '0.875rem',
      fontWeight: 500,
      letterSpacing: '0.0892857143em',
      lineHeight: '2.25rem',
      textTransform: 'uppercase',
    },
    caption: {
      fontSize: '0.75rem',
      fontWeight: 400,
      letterSpacing: '0.0333333333em',
      lineHeight: '1.25rem',
    },
    overline: {
      fontSize: '0.75rem',
      fontWeight: 500,
      letterSpacing: '0.1666666667em',
      lineHeight: '2rem',
      textTransform: 'uppercase',
    },
  },

  shape: {
    borderRadius: 2,
  },

  spacing: 8,

  components: {
    // Button Component
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'uppercase',
          fontWeight: 600,
          fontSize: '0.875rem',
          letterSpacing: '0.0892857143em',
          padding: '10px 24px',
          borderRadius: '2px',
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.12)',
          },
        },
        contained: {
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.12)',
          },
        },
        containedPrimary: {
          backgroundColor: firebaseColors.primary,
          color: '#fff',
          '&:hover': {
            backgroundColor: firebaseColors.primaryDark,
          },
          '&:disabled': {
            backgroundColor: firebaseColors.mediumGrey,
            color: firebaseColors.textSecondary,
          },
        },
        containedSecondary: {
          backgroundColor: firebaseColors.secondary,
          color: '#fff',
          '&:hover': {
            backgroundColor: '#F57C00',
          },
        },
        outlined: {
          borderColor: firebaseColors.primary,
          color: firebaseColors.primary,
          '&:hover': {
            backgroundColor: 'rgba(25, 118, 210, 0.04)',
            borderColor: firebaseColors.primaryDark,
          },
        },
        text: {
          color: firebaseColors.primary,
          '&:hover': {
            backgroundColor: 'rgba(25, 118, 210, 0.08)',
          },
        },
        sizeSmall: {
          padding: '6px 16px',
          fontSize: '0.75rem',
        },
        sizeLarge: {
          padding: '12px 32px',
          fontSize: '1rem',
        },
      },
    },

    // Card Component
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '2px',
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
          border: `1px solid ${firebaseColors.mediumGrey}`,
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.15)',
          },
          backgroundColor: firebaseColors.white,
        },
      },
    },

    // CardHeader
    MuiCardHeader: {
      styleOverrides: {
        root: {
          padding: '24px',
          borderBottom: `1px solid ${firebaseColors.mediumGrey}`,
        },
        title: {
          fontSize: '1.25rem',
          fontWeight: 600,
          color: firebaseColors.textPrimary,
        },
        subheader: {
          color: firebaseColors.textSecondary,
          fontSize: '0.875rem',
        },
      },
    },

    // CardContent
    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: '24px',
          '&:last-child': {
            paddingBottom: '24px',
          },
        },
      },
    },

    // TextField Component
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
      },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            backgroundColor: firebaseColors.white,
            borderRadius: '4px',
            transition: 'all 0.2s ease-in-out',
            '& fieldset': {
              borderColor: firebaseColors.mediumGrey,
              borderWidth: '1px',
            },
            '&:hover fieldset': {
              borderColor: firebaseColors.primary,
            },
            '&.Mui-focused fieldset': {
              borderColor: firebaseColors.primary,
              borderWidth: '2px',
            },
          },
          '& .MuiInputBase-input': {
            color: firebaseColors.textPrimary,
            fontSize: '0.875rem',
            padding: '12px 14px',
            '&::placeholder': {
              color: firebaseColors.textSecondary,
              opacity: 0.7,
            },
          },
          '& .MuiInputLabel-root': {
            color: firebaseColors.textSecondary,
            fontSize: '0.875rem',
            '&.Mui-focused': {
              color: firebaseColors.primary,
            },
          },
        },
      },
    },

    // OutlinedInput
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: '4px',
          '& fieldset': {
            borderColor: firebaseColors.mediumGrey,
          },
          '&:hover fieldset': {
            borderColor: firebaseColors.primary,
          },
          '&.Mui-focused fieldset': {
            borderColor: firebaseColors.primary,
            borderWidth: '2px',
          },
        },
        input: {
          padding: '12px 14px',
          color: firebaseColors.textPrimary,
        },
      },
    },

    // InputBase
    MuiInputBase: {
      styleOverrides: {
        root: {
          fontSize: '0.875rem',
        },
        input: {
          '&::placeholder': {
            color: firebaseColors.textSecondary,
            opacity: 0.7,
          },
        },
      },
    },

    // FormLabel
    MuiFormLabel: {
      styleOverrides: {
        root: {
          color: firebaseColors.textSecondary,
          fontSize: '0.875rem',
          fontWeight: 500,
          '&.Mui-focused': {
            color: firebaseColors.primary,
          },
        },
      },
    },

    // Select Component
    MuiSelect: {
      styleOverrides: {
        root: {
          borderRadius: '4px',
        },
      },
    },

    // MenuItem
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontSize: '0.875rem',
          padding: '8px 16px',
          '&:hover': {
            backgroundColor: 'rgba(25, 118, 210, 0.08)',
          },
          '&.Mui-selected': {
            backgroundColor: 'rgba(25, 118, 210, 0.12)',
            color: firebaseColors.primary,
            '&:hover': {
              backgroundColor: 'rgba(25, 118, 210, 0.16)',
            },
          },
        },
      },
    },

    // Checkbox
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: firebaseColors.mediumGrey,
          padding: '4px',
          '&.Mui-checked': {
            color: firebaseColors.primary,
          },
          '&.Mui-disabled': {
            color: firebaseColors.divider,
          },
        },
      },
    },

    // Radio Button
    MuiRadio: {
      styleOverrides: {
        root: {
          color: firebaseColors.mediumGrey,
          padding: '4px',
          '&.Mui-checked': {
            color: firebaseColors.primary,
          },
          '&.Mui-disabled': {
            color: firebaseColors.divider,
          },
        },
      },
    },

    // Switch
    MuiSwitch: {
      styleOverrides: {
        root: {
          padding: '8px',
        },
        switchBase: {
          color: firebaseColors.mediumGrey,
          '&.Mui-checked': {
            color: firebaseColors.primary,
            '& + .MuiSwitch-track': {
              backgroundColor: 'rgba(25, 118, 210, 0.5)',
            },
          },
        },
        track: {
          backgroundColor: firebaseColors.divider,
          opacity: 1,
        },
      },
    },

    // AppBar
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: firebaseColors.white,
          color: firebaseColors.textPrimary,
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
          borderBottom: `1px solid ${firebaseColors.mediumGrey}`,
        },
        colorPrimary: {
          backgroundColor: firebaseColors.primary,
          color: '#fff',
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.15)',
        },
      },
    },

    // Toolbar
    MuiToolbar: {
      styleOverrides: {
        root: {
          minHeight: '64px',
          padding: '0 24px',
        },
      },
    },

    // Drawer
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: firebaseColors.white,
          border: `1px solid ${firebaseColors.mediumGrey}`,
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.12)',
        },
      },
    },

    // ListItem
    MuiListItem: {
      styleOverrides: {
        root: {
          padding: '12px 16px',
          '&:hover': {
            backgroundColor: 'rgba(0, 0, 0, 0.04)',
          },
          '&.Mui-selected': {
            backgroundColor: 'rgba(25, 118, 210, 0.08)',
            color: firebaseColors.primary,
            '&:hover': {
              backgroundColor: 'rgba(25, 118, 210, 0.12)',
            },
          },
        },
      },
    },

    // ListItemIcon
    MuiListItemIcon: {
      styleOverrides: {
        root: {
          minWidth: '40px',
          color: firebaseColors.textSecondary,
        },
      },
    },

    // ListItemText
    MuiListItemText: {
      styleOverrides: {
        primary: {
          fontSize: '0.875rem',
          fontWeight: 500,
          color: firebaseColors.textPrimary,
        },
        secondary: {
          fontSize: '0.75rem',
          color: firebaseColors.textSecondary,
        },
      },
    },

    // Dialog
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: '2px',
          boxShadow: '0 5px 20px rgba(0, 0, 0, 0.2)',
          backgroundColor: firebaseColors.white,
        },
      },
    },

    // DialogTitle
    MuiDialogTitle: {
      styleOverrides: {
        root: {
          padding: '24px',
          fontSize: '1.25rem',
          fontWeight: 600,
          color: firebaseColors.textPrimary,
          borderBottom: `1px solid ${firebaseColors.mediumGrey}`,
        },
      },
    },

    // DialogContent
    MuiDialogContent: {
      styleOverrides: {
        root: {
          padding: '24px',
          color: firebaseColors.textPrimary,
        },
      },
    },

    // DialogActions
    MuiDialogActions: {
      styleOverrides: {
        root: {
          padding: '16px 24px',
          borderTop: `1px solid ${firebaseColors.mediumGrey}`,
          gap: '8px',
        },
      },
    },

    // Tabs
    MuiTabs: {
      styleOverrides: {
        root: {
          borderBottom: `1px solid ${firebaseColors.mediumGrey}`,
          backgroundColor: firebaseColors.lightGrey,
        },
        indicator: {
          backgroundColor: firebaseColors.primary,
          height: '3px',
        },
      },
    },

    // Tab
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: 'uppercase',
          fontWeight: 500,
          fontSize: '0.875rem',
          letterSpacing: '0.0892857143em',
          color: firebaseColors.textSecondary,
          padding: '12px 24px',
          minHeight: '48px',
          '&:hover': {
            color: firebaseColors.textPrimary,
            backgroundColor: 'rgba(0, 0, 0, 0.04)',
          },
          '&.Mui-selected': {
            color: firebaseColors.primary,
          },
          '&.Mui-disabled': {
            color: firebaseColors.divider,
          },
        },
      },
    },

    // Chip
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: '16px',
          fontSize: '0.75rem',
          fontWeight: 500,
          padding: '0 8px',
          height: '32px',
        },
        filled: {
          backgroundColor: firebaseColors.lightGrey,
          color: firebaseColors.textPrimary,
        },
        outlined: {
          borderColor: firebaseColors.mediumGrey,
          color: firebaseColors.textPrimary,
        },
        colorPrimary: {
          backgroundColor: 'rgba(25, 118, 210, 0.12)',
          color: firebaseColors.primary,
        },
      },
    },

    // Alert
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: '4px',
          border: '1px solid',
          fontSize: '0.875rem',
        },
        standardSuccess: {
          backgroundColor: 'rgba(76, 175, 80, 0.1)',
          color: '#2E7D32',
          borderColor: '#4CAF50',
        },
        standardError: {
          backgroundColor: 'rgba(244, 67, 54, 0.1)',
          color: '#C62828',
          borderColor: '#F44336',
        },
        standardWarning: {
          backgroundColor: 'rgba(255, 152, 0, 0.1)',
          color: '#F57C00',
          borderColor: '#FF9800',
        },
        standardInfo: {
          backgroundColor: 'rgba(33, 150, 243, 0.1)',
          color: '#0D47A1',
          borderColor: '#2196F3',
        },
      },
    },

    // Badge
    MuiBadge: {
      styleOverrides: {
        badge: {
          backgroundColor: firebaseColors.error,
          color: '#fff',
          fontSize: '0.75rem',
          fontWeight: 600,
          minWidth: '20px',
          height: '20px',
          borderRadius: '50%',
        },
      },
    },

    // Tooltip
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: firebaseColors.darkGrey,
          color: '#fff',
          fontSize: '0.75rem',
          padding: '8px 12px',
          borderRadius: '4px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
        },
        arrow: {
          color: firebaseColors.darkGrey,
        },
      },
    },

    // Paper
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: firebaseColors.white,
          backgroundImage: 'none',
        },
        elevation0: {
          boxShadow: 'none',
          backgroundColor: firebaseColors.white,
        },
        elevation1: {
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
        },
        elevation2: {
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.12)',
        },
        elevation3: {
          boxShadow: '0 6px 12px rgba(0, 0, 0, 0.15)',
        },
        elevation4: {
          boxShadow: '0 8px 16px rgba(0, 0, 0, 0.15)',
        },
      },
    },

    // Table
    MuiTable: {
      styleOverrides: {
        root: {
          borderCollapse: 'collapse',
        },
      },
    },

    // TableHead
    MuiTableHead: {
      styleOverrides: {
        root: {
          backgroundColor: firebaseColors.lightGrey,
        },
      },
    },

    // TableCell
    MuiTableCell: {
      styleOverrides: {
        root: {
          padding: '16px',
          fontSize: '0.875rem',
          borderColor: firebaseColors.mediumGrey,
        },
        head: {
          fontWeight: 600,
          color: firebaseColors.textPrimary,
          backgroundColor: firebaseColors.lightGrey,
          borderBottom: `2px solid ${firebaseColors.mediumGrey}`,
        },
        body: {
          color: firebaseColors.textPrimary,
          borderBottom: `1px solid ${firebaseColors.mediumGrey}`,
        },
      },
    },

    // TableRow
    MuiTableRow: {
      styleOverrides: {
        root: {
          '&:hover': {
            backgroundColor: 'rgba(25, 118, 210, 0.04)',
          },
          '&.Mui-selected': {
            backgroundColor: 'rgba(25, 118, 210, 0.08)',
            '&:hover': {
              backgroundColor: 'rgba(25, 118, 210, 0.12)',
            },
          },
        },
      },
    },

    // Pagination
    MuiPaginationItem: {
      styleOverrides: {
        root: {
          fontSize: '0.875rem',
          fontWeight: 500,
          borderRadius: '4px',
          border: `1px solid ${firebaseColors.mediumGrey}`,
          '&:hover': {
            backgroundColor: 'rgba(25, 118, 210, 0.08)',
            borderColor: firebaseColors.primary,
          },
        },
        selected: {
          backgroundColor: firebaseColors.primary,
          color: '#fff',
          border: `1px solid ${firebaseColors.primary}`,
          '&:hover': {
            backgroundColor: firebaseColors.primaryDark,
            borderColor: firebaseColors.primaryDark,
          },
        },
      },
    },

    // Breadcrumbs
    MuiBreadcrumbs: {
      styleOverrides: {
        root: {
          fontSize: '0.875rem',
        },
        li: {
          color: firebaseColors.textSecondary,
          '& a': {
            color: firebaseColors.primary,
            textDecoration: 'none',
            '&:hover': {
              textDecoration: 'underline',
            },
          },
        },
      },
    },

    // Link
    MuiLink: {
      styleOverrides: {
        root: {
          color: firebaseColors.primary,
          textDecoration: 'none',
          fontWeight: 500,
          cursor: 'pointer',
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            color: firebaseColors.primaryDark,
            textDecoration: 'underline',
          },
        },
      },
    },

    // Divider
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: firebaseColors.mediumGrey,
          marginTop: '16px',
          marginBottom: '16px',
        },
      },
    },

    // Linear Progress
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          height: '4px',
          borderRadius: '2px',
          backgroundColor: firebaseColors.mediumGrey,
        },
        bar: {
          borderRadius: '2px',
        },
        colorPrimary: {
          backgroundColor: firebaseColors.primary,
        },
      },
    },

    // Circular Progress
    MuiCircularProgress: {
      styleOverrides: {
        root: {
          color: firebaseColors.primary,
        },
      },
    },

    // Skeleton
    MuiSkeleton: {
      styleOverrides: {
        root: {
          backgroundColor: firebaseColors.mediumGrey,
        },
      },
    },

    // Menu
    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: '2px',
          boxShadow: '0 5px 20px rgba(0, 0, 0, 0.2)',
          border: `1px solid ${firebaseColors.mediumGrey}`,
          minWidth: '200px',
        },
      },
    },

    // Popover
    MuiPopover: {
      styleOverrides: {
        paper: {
          borderRadius: '2px',
          boxShadow: '0 5px 20px rgba(0, 0, 0, 0.2)',
        },
      },
    },

    // Snackbar
    MuiSnackbar: {
      styleOverrides: {
        root: {
          '& .MuiSnackbarContent-root': {
            borderRadius: '4px',
            backgroundColor: firebaseColors.darkGrey,
            color: '#fff',
          },
        },
      },
    },

    // Stepper
    MuiStepIcon: {
      styleOverrides: {
        root: {
          color: firebaseColors.mediumGrey,
          fontSize: '28px',
          '&.Mui-active': {
            color: firebaseColors.primary,
          },
          '&.Mui-completed': {
            color: firebaseColors.success,
          },
        },
      },
    },

    // Step Label
    MuiStepLabel: {
      styleOverrides: {
        label: {
          fontSize: '0.875rem',
          color: firebaseColors.textSecondary,
          '&.Mui-active': {
            color: firebaseColors.primary,
            fontWeight: 600,
          },
          '&.Mui-completed': {
            color: firebaseColors.textPrimary,
          },
        },
      },
    },

    // Rating
    MuiRating: {
      styleOverrides: {
        root: {
          color: firebaseColors.secondary,
        },
        iconFilled: {
          color: firebaseColors.secondary,
        },
        iconEmpty: {
          color: firebaseColors.mediumGrey,
        },
      },
    },

    // Slider
    MuiSlider: {
      styleOverrides: {
        root: {
          color: firebaseColors.primary,
          height: '4px',
        },
        thumb: {
          width: '20px',
          height: '20px',
          backgroundColor: firebaseColors.primary,
          border: `2px solid ${firebaseColors.white}`,
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.15)',
          '&:hover': {
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
          },
        },
        track: {
          backgroundColor: firebaseColors.primary,
          height: '4px',
        },
        rail: {
          backgroundColor: firebaseColors.mediumGrey,
          height: '4px',
        },
      },
    },

    // Autocomplete
    MuiAutocomplete: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            padding: '8px 14px',
          },
        },
        paper: {
          borderRadius: '4px',
          boxShadow: '0 5px 20px rgba(0, 0, 0, 0.2)',
          border: `1px solid ${firebaseColors.mediumGrey}`,
        },
        option: {
          fontSize: '0.875rem',
          padding: '8px 16px',
          '&:hover': {
            backgroundColor: 'rgba(25, 118, 210, 0.08)',
          },
          '&[aria-selected="true"]': {
            backgroundColor: 'rgba(25, 118, 210, 0.12)',
            color: firebaseColors.primary,
          },
        },
      },
    },

    // Typography
    MuiTypography: {
      styleOverrides: {
        root: {
          color: firebaseColors.textPrimary,
        },
        h1: {
          fontSize: '6rem',
          fontWeight: 700,
          lineHeight: '7rem',
        },
        h2: {
          fontSize: '3.75rem',
          fontWeight: 700,
          lineHeight: '4.5rem',
        },
        h3: {
          fontSize: '3rem',
          fontWeight: 700,
          lineHeight: '3.5rem',
        },
        h4: {
          fontSize: '2.125rem',
          fontWeight: 700,
          lineHeight: '2.5rem',
        },
        h5: {
          fontSize: '1.5rem',
          fontWeight: 700,
          lineHeight: '2rem',
        },
        h6: {
          fontSize: '1.25rem',
          fontWeight: 700,
          lineHeight: '1.75rem',
        },
        subtitle1: {
          fontSize: '1rem',
          fontWeight: 500,
          lineHeight: '1.75rem',
        },
        subtitle2: {
          fontSize: '0.875rem',
          fontWeight: 500,
          lineHeight: '1.375rem',
        },
        body1: {
          fontSize: '1rem',
          fontWeight: 400,
          lineHeight: '1.5rem',
        },
        body2: {
          fontSize: '0.875rem',
          fontWeight: 400,
          lineHeight: '1.25rem',
        },
        caption: {
          fontSize: '0.75rem',
          fontWeight: 400,
          lineHeight: '1.25rem',
          color: firebaseColors.textSecondary,
        },
        overline: {
          fontSize: '0.75rem',
          fontWeight: 500,
          lineHeight: '2rem',
          textTransform: 'uppercase',
          color: firebaseColors.textSecondary,
        },
      },
    },

    // Fab (Floating Action Button)
    MuiFab: {
      styleOverrides: {
        root: {
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            boxShadow: '0 6px 16px rgba(0, 0, 0, 0.2)',
            transform: 'scale(1.05)',
          },
        },
        primary: {
          backgroundColor: firebaseColors.primary,
          color: '#fff',
        },
      },
    },

    // Icon Button
    MuiIconButton: {
      styleOverrides: {
        root: {
          color: firebaseColors.textSecondary,
          padding: '12px',
          borderRadius: '4px',
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            backgroundColor: 'rgba(0, 0, 0, 0.04)',
            color: firebaseColors.textPrimary,
          },
          '&.Mui-disabled': {
            color: firebaseColors.divider,
          },
        },
        colorPrimary: {
          color: firebaseColors.primary,
          '&:hover': {
            backgroundColor: 'rgba(25, 118, 210, 0.08)',
          },
        },
        colorSecondary: {
          color: firebaseColors.secondary,
          '&:hover': {
            backgroundColor: 'rgba(255, 165, 0, 0.08)',
          },
        },
      },
    },

    // Box
    MuiBox: {
      styleOverrides: {
        root: {
          boxSizing: 'border-box',
        },
      },
    },

    // Container
    MuiContainer: {
      styleOverrides: {
        root: {
          paddingLeft: '16px',
          paddingRight: '16px',
        },
      },
    },

    // Grid
    MuiGrid: {
      styleOverrides: {
        root: {
          boxSizing: 'border-box',
        },
      },
    },
  },
});

export default haikuTheme;