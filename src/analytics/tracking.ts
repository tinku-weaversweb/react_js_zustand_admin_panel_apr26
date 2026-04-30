export const trackEvent = (eventName: string, properties?: Record<string, any>) => {
  // Mock sending event tracking to an analytics provider (e.g. Mixpanel, GA4)
  console.log(`[Analytics] Track Event: ${eventName}`, properties);
};
