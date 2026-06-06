"use client";

import { useEffect, useMemo, useState } from "react";
import { AxiosError, type AxiosRequestConfig } from "axios";
import { httpClient } from "@/lib/http-client";

type CacheEntry<T> = {
  data: T;
  timestamp: number;
};

const responseCache = new Map<string, CacheEntry<unknown>>();
const inFlightRequests = new Map<string, Promise<unknown>>();

type UseFetchDataOptions<T> = AxiosRequestConfig & {
  enabled?: boolean;
  initialData?: T;
  cacheKey?: string;
  revalidateMs?: number;
};

export function useFetchData<T>(
  url: string,
  {
    enabled = true,
    initialData,
    cacheKey,
  revalidateMs = 60_000,
  ...config
}: UseFetchDataOptions<T> = {},
) {
  const resolvedCacheKey = cacheKey ?? url;

  const [data, setData] = useState<T | undefined>(initialData);
  const [error, setError] = useState<AxiosError | null>(null);
  const [isLoading, setIsLoading] = useState(enabled);

  const stableConfig = useMemo(
    () => JSON.stringify({ params: config.params, method: config.method }),
    [config.params, config.method],
  );

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const cached = responseCache.get(resolvedCacheKey) as CacheEntry<T> | undefined;
    const hasFreshCache =
      Boolean(cached) && Date.now() - (cached?.timestamp ?? 0) < revalidateMs;

    if (hasFreshCache && cached) {
      queueMicrotask(() => {
        setData(cached.data);
        setIsLoading(false);
      });
      return;
    }

    const controller = new AbortController();

    async function loadData() {
      try {
        setIsLoading(true);
        setError(null);

        const existingRequest = inFlightRequests.get(resolvedCacheKey) as
          | Promise<T>
          | undefined;

        const request =
          existingRequest ??
          httpClient
            .request<T>({
              url,
              signal: controller.signal,
              ...config,
            })
            .then((response) => response.data)
            .finally(() => {
              inFlightRequests.delete(resolvedCacheKey);
            });

        if (!existingRequest) {
          inFlightRequests.set(resolvedCacheKey, request);
        }

        const responseData = await request;

        responseCache.set(resolvedCacheKey, {
          data: responseData,
          timestamp: Date.now(),
        });
        setData(responseData);
      } catch (requestError) {
        if (controller.signal.aborted) {
          return;
        }

        setError(requestError as AxiosError);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadData();

    return () => {
      controller.abort();
    };
    // stableConfig keeps the effect from refetching on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, resolvedCacheKey, revalidateMs, stableConfig, url]);

  return { data, error, isLoading };
}
