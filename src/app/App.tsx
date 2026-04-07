import { RouterProvider } from 'react-router';
import { router } from './routes';
import { ThemeProvider } from './contexts/ThemeContext';
import { RewardsProvider } from './contexts/RewardsContext';
import { AuthProvider } from './contexts/AuthContext';
import { Toaster } from './components/ui/sonner';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <RewardsProvider>
          <RouterProvider router={router} />
          <Toaster position="top-center" richColors />
        </RewardsProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}