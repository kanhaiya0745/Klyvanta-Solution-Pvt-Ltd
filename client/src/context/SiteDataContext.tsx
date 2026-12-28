import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { FALLBACK_SITE_DATA } from '../data/fallbackData';
import { fetchSiteData } from '../lib/api';
import type { SiteDataPayload } from '../types/site';

interface SiteDataContextValue {
  data: SiteDataPayload;
  loading: boolean;
  apiReachable: boolean;
  refreshSiteData: () => Promise<void>;
}

const SiteDataContext = createContext<SiteDataContextValue>({
  data: FALLBACK_SITE_DATA,
  loading: false,
  apiReachable: false,
  refreshSiteData: async () => {},
});

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SiteDataPayload>(FALLBACK_SITE_DATA);
  const [loading, setLoading] = useState(true);
  const [apiReachable, setApiReachable] = useState(false);

  const refreshSiteData = useCallback(async () => {
    try {
      const payload = await fetchSiteData();
      setData(payload);
      setApiReachable(true);
    } catch {
      setApiReachable(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshSiteData();
  }, [refreshSiteData]);

  return (
    <SiteDataContext.Provider value={{ data, loading, apiReachable, refreshSiteData }}>
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  return useContext(SiteDataContext);
}
