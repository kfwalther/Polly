// Group positive portfolio values for the pie chart.
export function aggregatePieChartData(chartData, displayDataset, includeCash, groupBy = 'ticker') {
    const groupedValues = new Map()

    chartData
        .filter(stock => Number(stock[displayDataset]) > 0.0)
        .filter(stock => includeCash || stock.equityType !== 'Cash')
        .forEach(stock => {
            let label = stock.ticker

            if (stock.equityType === 'Cash' || stock.ticker === 'CASH') {
                label = 'Cash'
            } else if (groupBy === 'sector') {
                label = stock.sector && stock.sector.trim() ? stock.sector : 'Unclassified'
            } else if (groupBy === 'industry') {
                label = stock.industry && stock.industry.trim() ? stock.industry : 'Unclassified'
            }

            groupedValues.set(label, (groupedValues.get(label) || 0) + Number(stock[displayDataset]))
        })

    return Array.from(groupedValues, ([label, value]) => ({ label, value }))
        .sort((first, second) => second.value - first.value)
}
