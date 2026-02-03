import { Menu as MenuIcon } from '@mui/icons-material';
import {
    BottomNavigation,
    BottomNavigationAction,
    Menu,
    MenuItem,
    SxProps,
    Theme,
    useTheme,
    useMediaQuery,
} from '@mui/material';
import { useRouter } from 'next/router';
import React, { useState, useRef, useEffect, Children, ReactElement } from 'react';

interface BottomNavigationPlusProps {
    children: React.ReactNode;
    value?: number;
    onChange?: (event: React.SyntheticEvent<Element, Event>, value: any) => void;
    showLabels?: boolean;
    sx?: SxProps<Theme>;
}

const BottomNavigationPlus: React.FC<BottomNavigationPlusProps> = ({
    children,
    value,
    onChange,
    showLabels = false,
    sx,
}) => {
    const [visibleItems, setVisibleItems] = useState<number>(0);
    const [menuAnchorEl, setMenuAnchorEl] = useState<null | HTMLElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const router = useRouter();

    // Calculate how many items can fit based on container width
    useEffect(() => {
        const calculateVisibleItems = () => {
            if (!containerRef.current) return;
            
            const containerWidth = containerRef.current.offsetWidth;
            // Approximate width per item (including margins)
            const itemWidth = isMobile ? 80 : 100; 
            // Reserve space for menu button
            const availableWidth = containerWidth - itemWidth;
            const possibleItems = Math.floor(availableWidth / itemWidth);
            
            setVisibleItems(Math.max(1, possibleItems));
        };

        calculateVisibleItems();
        window.addEventListener('resize', calculateVisibleItems);
        return () => window.removeEventListener('resize', calculateVisibleItems);
    }, [isMobile]);

    const childrenArray = Children.toArray(children).filter(Boolean) as ReactElement[];
    const visibleChildren = childrenArray.slice(0, visibleItems);
    const menuChildren = childrenArray.slice(visibleItems);

    const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
        setMenuAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setMenuAnchorEl(null);
    };

    const handleMenuItemClick = (
        childProps: any,
        event: React.MouseEvent<HTMLLIElement>
    ) => {
        // Handle Next.js navigation if href is provided
        if (childProps.href) {
            router.push(childProps.href);
        }
        
        // Handle regular onClick if provided
        if (childProps.onClick) {
            childProps.onClick(event);
        }
        
        // Handle value change if onChange is provided
        if (onChange && childProps.value !== undefined) {
            onChange(event, childProps.value);
        }
        
        handleMenuClose();
    };

    return (
        <div ref={containerRef}>
            <BottomNavigation
                value={value}
                onChange={onChange}
                showLabels={showLabels}
                sx={sx}
            >
                {visibleChildren}
                
                {menuChildren.length > 0 && (
                    <BottomNavigationAction
                        data-testid="moreMenuButton"
                        label="More"
                        icon={<MenuIcon />}
                        onClick={handleMenuOpen}
                    />
                )}
            </BottomNavigation>

            <Menu
                anchorEl={menuAnchorEl}
                open={Boolean(menuAnchorEl)}
                onClose={handleMenuClose}
                anchorOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                }}
                transformOrigin={{
                    vertical: 'bottom',
                    horizontal: 'right',
                }}
            >
                {menuChildren.map((child, index) => (
                    <MenuItem
                        key={index}
                        onClick={(e) => handleMenuItemClick(child.props, e)}
                        sx={{ 
                            display: 'flex', 
                            alignItems: 'center',
                            gap: 1,
                            minWidth: 150
                        }}
                    >
                        {child.props.icon}
                        {child.props.label}
                    </MenuItem>
                ))}
            </Menu>
        </div>
    );
};

export default BottomNavigationPlus; 