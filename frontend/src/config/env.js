/**
 * Central place for environment-driven config. Wire your server URL here for integration.
 */
export const env = {
  apiBaseUrl: (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, ''),
  useMockData:
    import.meta.env.VITE_USE_MOCK_DATA === 'true' ||
    import.meta.env.VITE_USE_MOCK_DATA === '1' ||
    !import.meta.env.VITE_API_BASE_URL,
}
