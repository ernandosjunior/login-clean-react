import React, { createContext, useContext, useMemo } from 'react';
import type { HttpPostClient } from '@/data/protocols/http/HttpPostClient';
import { AxiosHttpClient } from '@/infra/http/AxiosHttpClient';
// import { FetchHttpClient } from '@/infra/http/FetchHttpClient';

const HttpClientContext = createContext<HttpPostClient | null>(null);

export function HttpClientProvider({ children }: { children: React.ReactNode }) {
  const client = useMemo<HttpPostClient>(() => {
    return new AxiosHttpClient();
    // return new FetchHttpClient(); // troque aqui se quiser usar fetch
  }, []);
  return <HttpClientContext.Provider value={client}>{children}</HttpClientContext.Provider>;
}

export function useHttpClient(): HttpPostClient {
  const ctx = useContext(HttpClientContext);
  if (!ctx) throw new Error('HttpClientProvider não encontrado na árvore');
  return ctx;
}