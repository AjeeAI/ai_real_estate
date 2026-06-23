'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { useState } from 'react';

export default function Providers({ children }: { children: React.ReactNode }) {
  // We use useState to ensure the QueryClient is only created once per user session
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000, // Data stays fresh for 1 minute before refetching
      },
    },
  }));

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {/* This adds a little floating flower icon in dev mode to let you inspect your cache! */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}