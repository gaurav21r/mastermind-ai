import {BottomNavigationAction, SxProps, Theme} from '@mui/material';
import Link from 'next/link';
import React from 'react';
import MedicationIcon from '@mui/icons-material/Medication';
import ListAltIcon from '@mui/icons-material/ListAlt';
import NotificationsIcon from '@mui/icons-material/Notifications';
import BottomNavigationPlus from './BottomNavigationPlus';

interface AppBottomNavigationProps {
    sx?: SxProps<Theme>;
}

const AppBottomNavigation: React.FC<AppBottomNavigationProps> = ({sx}) => {
    return (
        <BottomNavigationPlus
            showLabels
            sx={sx}>
            <BottomNavigationAction
                label="Medicines"
                icon={<MedicationIcon />}
                LinkComponent={Link}
                href="/Medicine"
            />
            <BottomNavigationAction
                label="Logs"
                icon={<ListAltIcon />}
                LinkComponent={Link}
                href="/MedicineLog"
            />
            <BottomNavigationAction
                label="Reminders"
                icon={<NotificationsIcon />}
                LinkComponent={Link}
                href="/MedicineReminder"
            />
        </BottomNavigationPlus>
    );
};

export default AppBottomNavigation;
