/**
 * Type declarations for @tanstack/react-query when the package is not installed.
 * To fix at runtime: npm install @tanstack/react-query
 */
/// <reference types="react" />
declare module '@tanstack/react-query' {
  import type { ReactNode, FC } from 'react';
  export interface UseQueryOptions<
    TQueryFnData = unknown,
    TError = Error,
    TData = TQueryFnData,
    TQueryKey = readonly unknown[],
  > {
    queryKey?: TQueryKey;
    queryFn?: () => Promise<TQueryFnData>;
    enabled?: boolean;
    staleTime?: number;
    gcTime?: number;
    retry?: number | boolean;
    [key: string]: unknown;
  }

  export function useQuery<
    TQueryFnData = unknown,
    TError = Error,
    TData = TQueryFnData,
    TQueryKey = readonly unknown[],
  >(options: UseQueryOptions<TQueryFnData, TError, TData, TQueryKey>): {
    data: TData | undefined;
    error: TError | null;
    isError: boolean;
    isPending: boolean;
    isFetching: boolean;
    isSuccess: boolean;
    refetch: () => void;
    status: 'pending' | 'error' | 'success';
    fetchStatus: 'fetching' | 'paused' | 'idle';
  };

  export class QueryClient {
    constructor(config?: { defaultOptions?: { queries?: { retry?: number; refetchOnWindowFocus?: boolean } } });
  }

  export const QueryClientProvider: FC<{ client: QueryClient; children?: ReactNode }>;
}
