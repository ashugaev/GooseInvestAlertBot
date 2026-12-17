import { SpotClient, UnifiedAPIClient } from 'kucoin-api'

// Only public market data is read from KuCoin, so no API key is needed
export const kucoinSpotClient = new SpotClient()
export const kucoinUnifiedClient = new UnifiedAPIClient()
