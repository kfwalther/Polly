import { aggregatePieChartData } from './StockPieChartData'

const holdings = [
    { ticker: 'AAPL', equityType: 'Stock', sector: 'Technology', industry: 'Consumer Electronics', marketValue: 100 },
    { ticker: 'NVDA', equityType: 'Stock', sector: 'Technology', industry: 'Semiconductors', marketValue: 50 },
    { ticker: 'JNJ', equityType: 'Stock', sector: '', industry: '', marketValue: 25 },
    { ticker: 'CASH', equityType: 'Cash', sector: '', industry: '', marketValue: 10 },
]

test('aggregates market value by sector and preserves cash as a separate slice', () => {
    expect(aggregatePieChartData(holdings, 'marketValue', true, 'sector')).toEqual([
        { label: 'Technology', value: 150 },
        { label: 'Unclassified', value: 25 },
        { label: 'Cash', value: 10 },
    ])
})

test('excludes cash and keeps individual holdings in ticker mode', () => {
    expect(aggregatePieChartData(holdings, 'marketValue', false, 'ticker')).toEqual([
        { label: 'AAPL', value: 100 },
        { label: 'NVDA', value: 50 },
        { label: 'JNJ', value: 25 },
    ])
})
