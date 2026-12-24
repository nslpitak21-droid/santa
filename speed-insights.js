/**
 * Vercel Speed Insights initialization
 * This script loads and initializes Speed Insights for the application
 */

import { injectSpeedInsights } from '@vercel/speed-insights';

// Initialize Speed Insights
// In development, debug mode is enabled by default
// In production, metrics will be sent to Vercel automatically
injectSpeedInsights({
  debug: false, // Set to true to enable debug logging
});
