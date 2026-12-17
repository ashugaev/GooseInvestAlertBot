import { SymbolInfo } from 'kucoin-api'

import { countDigitsAfterDecimal } from '@/helpers/coundDigitsAfterDecimal'
import { kucoinSpotClient } from '@/marketApi/kucoin/index'
import { EMarketDataSources } from '@/marketApi/types'
import { EMarketInstrumentTypes, InstrumentsList } from '@/models'

export type KucoinSymbolInfo = SymbolInfo

const normalizeItem = (item: KucoinSymbolInfo): InstrumentsList => {
  const { baseCurrency, quoteCurrency, priceIncrement } = item

  const ticker = baseCurrency + quoteCurrency

  const result = {
    id: `kukoin_${ticker}`,
    source: EMarketDataSources.kucoin,
    currency: quoteCurrency,
    name: ticker,
    ticker: ticker,
    type: EMarketInstrumentTypes.Crypto,
    priceScale: countDigitsAfterDecimal(priceIncrement),
    sourceSpecificData: item,
  }

  return result
}

export const getInstrumentsKucoin = async (): Promise<InstrumentsList[]> => {
  try {
    const { data } = await kucoinSpotClient.getSymbols()

    const normalizedInstrumentsArray = data.map(normalizeItem)

    return normalizedInstrumentsArray
  } catch (e) {
    console.log(e)
    throw e
  }
}
