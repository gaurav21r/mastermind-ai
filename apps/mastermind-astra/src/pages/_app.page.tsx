'use client';
import {useEffect, useState} from 'react';
import type {AppProps} from 'next/app';
import dynamic from 'next/dynamic';
import {Stack, Box} from '@mui/material';
import {LocalizationProvider} from '@mui/x-date-pickers';
import {AdapterDayjs} from '@mui/x-date-pickers/AdapterDayjs';
import { ThemeProvider } from '@mui/material/styles';
import ScopedCssBaseline from '@mui/material/ScopedCssBaseline';
import AppBottomNavigation from '../components/AppBottomNavigation';
import {firebaseConfig} from '@/models/firebase';
import opusTheme from '@/components/themes/opus';
import geminiProTheme from '@/components/themes/geminiPro';
import {AstraDatabaseProvider } from '@astra-js/database';

// Separate component to use the context
function AppContent({Component, pageProps}: AppProps) {
    return (
        <Stack
            sx={{
                height: '100vh',
                width: '100%',
                position: 'fixed',
                overflowY: 'scroll',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
            }}>
            <Component
                {...pageProps}
            />
        </Stack>
    );
}

function App({Component, pageProps}: AppProps) {
    
    return (

         <AstraDatabaseProvider
                    config={firebaseConfig}
                    onError={() => {}}>
            <ThemeProvider theme={geminiProTheme}>
        
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <AppContent
                        Component={Component}
                        pageProps={pageProps}
                    />
                </LocalizationProvider>
            </ThemeProvider>
        </AstraDatabaseProvider>

    );
}

export default dynamic(() => Promise.resolve(App), {
    ssr: false,
});
