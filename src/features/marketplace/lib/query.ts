import { useState, useEffect, useCallback } from 'react';
import type { CalculateRateApiResponse, CalculateRateData, CalculateRateParams, SearchAgent } from './types';
import axios from 'axios';
import { API_BASE } from './config';




export function calculateRateQueryKey(params: CalculateRateParams | null): readonly unknown[] {
 
  if (!params) return ['calculateRate', 'disabled'];
  return ['calculateRate', params.from, params.to, params.amount];
}

async function fetchCalculateRate(params: CalculateRateParams): Promise<CalculateRateData> {
  const API_BASE = import.meta.env.VITE_API_URL ;
  const { from, to, amount } = params;
  const res = await axios.get<CalculateRateApiResponse>(`${API_BASE}/agent/calculate-rate`, {
    params: { from, to, amount },
  });
  if (res.status !== 200 || !res.data?.success) {
    throw new Error(res.data?.message || 'Failed to fetch rate');
  }
  const data = res.data.data;
  if (!data || typeof data.recipientReceives !== 'number') {
    throw new Error('Invalid rate response');
  }
  return data;
}

const rateCache = new Map<string, { data: CalculateRateData; ts: number }>();
const RATE_STALE_MS = 60 * 1000; // 1 min

function getRateCached(key: string): CalculateRateData | undefined {
  const entry = rateCache.get(key);
  if (!entry || Date.now() - entry.ts > RATE_STALE_MS) return undefined;
  return entry.data;
}

export function useCalculateRateQuery(params: CalculateRateParams | null) {
  const key = params ? JSON.stringify(calculateRateQueryKey(params)) : '';
  const amountNum = params ? parseFloat(params.amount) : 0;
  const enabled = !!params && params.from !== '' && params.to !== '' && params.from !== params.to && amountNum > 0;

  const [data, setData] = useState<CalculateRateData | undefined>(() =>
    enabled ? getRateCached(key) : undefined
  );
  const [error, setError] = useState<Error | null>(null);
  const [isFetching, setIsFetching] = useState(false);

  const refetch = useCallback(() => {
    if (!params || !enabled) return;
    const k = JSON.stringify(calculateRateQueryKey(params));
    const cached = getRateCached(k);
    if (cached !== undefined) {
      setData(cached);
      setError(null);
      return;
    }
    setIsFetching(true);
    setError(null);
    fetchCalculateRate(params)
      .then((rateData) => {
        rateCache.set(k, { data: rateData, ts: Date.now() });
        setData(rateData);
      })
      .catch((e) => {
        setError(e instanceof Error ? e : new Error(String(e)));
        setData(undefined);
      })
      .finally(() => setIsFetching(false));
  }, [params, enabled]);

  useEffect(() => {
    if (!enabled || !params) {
      setData(undefined);
      setError(null);
      return;
    }
    const k = key;
    const cached = getRateCached(k);
    if (cached !== undefined) {
      setData(cached);
      setError(null);
      return;
    }
    setIsFetching(true);
    setError(null);
    fetchCalculateRate(params)
      .then((rateData) => {
        rateCache.set(k, { data: rateData, ts: Date.now() });
        setData(rateData);
      })
      .catch((e) => {
        setError(e instanceof Error ? e : new Error(String(e)));
        setData(undefined);
      })
      .finally(() => setIsFetching(false));
  }, [key, enabled]);

  return {
    data,
    error,
    isError: !!error,
    isPending: enabled && data === undefined && !error,
    isFetching,
    isSuccess: data !== undefined,
    refetch,
    status: error ? 'error' : data !== undefined ? 'success' : 'pending',
    fetchStatus: isFetching ? 'fetching' : 'idle',
  };
}

export interface FindAgentsParams {
  amount: string;
  sendcurrency: string;
  receivecurrency: string;
}

export function findAgentsQueryKey(params: FindAgentsParams | null): readonly unknown[] {
  if (!params) return ['findAgents', 'disabled'];
  return ['findAgents', params.amount, params.sendcurrency, params.receivecurrency];
}

async function fetchFindAgents(params: FindAgentsParams): Promise<SearchAgent[]> {

  try {
    const res = await axios.get(`${API_BASE}/agent/search?sendcurrency=${params.sendcurrency}&receivecurrency=${params.receivecurrency}&amount=${params.amount}`);
    console.log(res, API_BASE);
    if (res.status !== 200) return [];
    const data = res.data;
    if (Array.isArray(data)) return data;
    if (data && typeof data === 'object' && Array.isArray(data.data)) return data.data;
    if (data && typeof data === 'object' && Array.isArray(data.agents)) return data.agents;
    if (data && typeof data === 'object' && Array.isArray(data.results)) return data.results;
    return [];
  } catch {
    return [];
  }
}

export type FindAgentsQueryData = SearchAgent[];

const cache = new Map<string, { data: SearchAgent[]; ts: number }>();
const STALE_MS = 2 * 60 * 1000;

function getCached(key: string): SearchAgent[] | undefined {
  const entry = cache.get(key);
  if (!entry || Date.now() - entry.ts > STALE_MS) return undefined;
  return entry.data;
}

export function useFindAgentsQuery(params: FindAgentsParams | null) {
  const key = params ? JSON.stringify(findAgentsQueryKey(params)) : '';
  const enabled = !!params && !!params.amount && parseFloat(params.amount) > 0;

  const [data, setData] = useState<SearchAgent[] | undefined>(() => (enabled ? getCached(key) : undefined));
  const [error, setError] = useState<Error | null>(null);
  const [isFetching, setIsFetching] = useState(false);

  const refetch = useCallback(() => {
    if (!params || !enabled) return;
    const k = JSON.stringify(findAgentsQueryKey(params));
    const cached = getCached(k);
    if (cached !== undefined) {
      setData(cached);
      setError(null);
      return;
    }
    setIsFetching(true);
    setError(null);
    fetchFindAgents(params)
      .then((agents) => {
        cache.set(k, { data: agents, ts: Date.now() });
        setData(agents);
      })
      .catch((e) => {
        setError(e instanceof Error ? e : new Error(String(e)));
        setData(undefined);
      })
      .finally(() => setIsFetching(false));
  }, [params, enabled]);

  useEffect(() => {
    if (!enabled || !params) return;
    const k = key;
    const cached = getCached(k);
    if (cached !== undefined) {
      setData(cached);
      setError(null);
      return;
    }
    setIsFetching(true);
    setError(null);
    fetchFindAgents(params)
      .then((agents) => {
        cache.set(k, { data: agents, ts: Date.now() });
        setData(agents);
      })
      .catch((e) => {
        setError(e instanceof Error ? e : new Error(String(e)));
        setData(undefined);
      })
      .finally(() => setIsFetching(false));
  }, [key, enabled]);

  return {
    data,
    error,
    isError: !!error,
    isPending: enabled && data === undefined && !error,
    isFetching,
    isSuccess: data !== undefined,
    refetch,
    status: error ? 'error' : data !== undefined ? 'success' : 'pending',
    fetchStatus: isFetching ? 'fetching' : 'idle',
  };
}
