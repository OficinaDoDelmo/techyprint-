import { injectSpeedInsights } from '@vercel/speed-insights';

/**
 * Initialize Vercel Speed Insights
 * This function should be called once in your app and must run in the client
 */
export function initSpeedInsights() {
  if (typeof window !== 'undefined') {
    injectSpeedInsights();
  }
}
