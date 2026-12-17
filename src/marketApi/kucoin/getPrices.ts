import { TickerPrices } from 'prices'

import { kucoinUnifiedClient } from '@/marketApi/kucoin/index'
import { InstrumentsList } from '@/models'

const logPrefix = '[GET KUCOIN PRICES]'

export const getPricesKucoin = async (
  tickerIds: string[],
  instrumentsData: InstrumentsList[]
): Promise<TickerPrices> => {
  try {
    const res = await kucoinUnifiedClient.getTickers({ tradeType: 'SPOT' })

    const tickers = res.data.list

    const notFoundItems = []

    const pricesNormilized: TickerPrices = tickers.reduce<TickerPrices>(
      (acc, item) => {
        const dataItem = instrumentsData.find(
          (el) => el.ticker === item.symbol.replace('-', '')
        )

        const lastPriceNumber = Number(item.lastPrice)

        if (dataItem && lastPriceNumber) {
          acc.push([dataItem.ticker, lastPriceNumber, dataItem.id, dataItem])
        } else {
          notFoundItems.push(item.symbol)
        }

        return acc
      },
      []
    )

    if (notFoundItems.length) {
      console.error(logPrefix, 'Not found items:', notFoundItems)
    }

    return pricesNormilized
  } catch (e) {
    console.log(logPrefix, e)
    throw e
  }
}
