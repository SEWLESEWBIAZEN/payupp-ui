import { RouterProvider } from 'react-router-dom';
import { router } from './routes';
import { ThemeProvider } from '@/shared/theme/ThemeProvider';

function App() {
  return (
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}

export default App;
