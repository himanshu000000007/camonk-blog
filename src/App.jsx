// src/App.jsx

import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { queryClient } from './lib/queryClient';
import { Home } from './pages/Home';

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Home />
      {/* React Query Devtools for development */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
    
  );
}

export default App;