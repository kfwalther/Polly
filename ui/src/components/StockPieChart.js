import { Chart } from 'react-google-charts';
import { aggregatePieChartData } from './StockPieChartData'

export const PieChartColors = [
    '#3366cc',
    '#dc3912',
    '#ff9900',
    '#109618',
    '#990099',
    '#0099c6',
    '#dd4477',
    '#66aa00',
    '#b82e2e',
    '#316395',
    '#994499',
    '#22aa99',
    '#aaaa11',
    '#6633cc',
    '#e67300',
    '#8b0707',
    '#651067',
    '#329262',
    '#5574a6',
    '#3b3eac',
    '#b77322',
    '#16d620',
    '#b91383',
    '#f4359e',
    '#9c5935',
    '#a9c413',
    '#2a778d',
    '#668d1c',
    '#bea413',
    '#0c5922',
    '#743411'
]

// Returns a pie chart of stocks, after filtering, with an underlay label in the center of the pie.
export function StockPieChart({ chartData, displayDataset, includeCash, title, titleDesc, tickerColors, groupBy = 'ticker' }) {

    var orderedColors = []
    // Define the options for this pie chart.
    var chartOptions = {
        legend: 'none',
        backgroundColor: 'transparent',
        pieSliceText: 'label',
        pieSliceTextStyle: { fontSize: 10 },
        pieHole: 0.25,
        sliceVisibilityThreshold: .003,
        chartArea: { top: 0, bottom: 0, left: 25, right: 25 }
    }

    function getFilteredChartData() {
        const groupedData = aggregatePieChartData(chartData, displayDataset, includeCash, groupBy)
        // Keep the existing ticker palette for the individual-holdings view and
        // assign a stable palette position to aggregate views.
        orderedColors = groupedData.map((group, index) =>
            groupBy === 'ticker' && tickerColors && tickerColors.has(group.label)
                ? tickerColors.get(group.label)
                : PieChartColors[index % PieChartColors.length]
        )
        chartOptions.colors = orderedColors
        // Put the grouped values in an array, and add a column header.
        let data = groupedData.map(group => [group.label, group.value])
        data.unshift(['Ticker', 'Displayed Dataset'])
        return data
    }

    return (
        <>
            <div className="piechart-container">
                <Chart
                    chartType="PieChart"
                    data={getFilteredChartData()}
                    options={chartOptions}
                    width={"100%"}
                    height={"750px"}
                />
                <div className="piechart-underlaylabel">{titleDesc}</div>
                <div className="piechart-underlay">{title}</div>
            </div>
        </>
    );
}

