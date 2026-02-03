import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Stack } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

// Import your pages
import Index from './pages/index.page';
import Mastermind from './pages/Mastermind/index.page';
import SignIn from './pages/SignIn/index.page';
import UserProfile from './pages/UserProfile/index.page';

function App() {
  useEffect(() => {
    // Initialize Firestore once for the entire app
    // initializeDatabase(firebaseApp);
    // initializeAuthInstance(firebaseApp);
  }, []);

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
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
        }}
      >
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/mastermind" element={<Mastermind />} />
        </Routes>
      </Stack>
    </LocalizationProvider>
  );
}

export default App;
