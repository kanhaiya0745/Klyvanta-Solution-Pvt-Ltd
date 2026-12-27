import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { FALLBACK_SITE_DATA } from '../data/fallbackData';
import { fetchSiteData } from '../lib/api';
import type { SiteDataPayload } from '../types/site';

interface SiteDataContextValue {
  data: SiteDataPayload;
  loading: boolean;
  apiReachable: boolean;
}

const SiteDataContext = createContext<SiteDataContextValue>({
  data: FALLBACK_SITE_DATA,
  loading: false,
  apiReachable: false,
});

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SiteDataPayload>(FALLBACK_SITE_DATA);
  const [loading, setLoading] = useState(true);
  const [apiReachable, setApiReachable] = useState(false);

  useEffect(() => {
    let active = true;
    fetchSiteData()
      .then((payload) => {
        if (!active) return;
        setData(payload);
        setApiReachable(true);
      })
      .catch(() => {
        if (!active) return;
        setApiReachable(false);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <SiteDataContext.Provider value={{ data, loading, apiReachable }}>
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  return useContext(SiteDataContext);
}
