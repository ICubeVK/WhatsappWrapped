import { randomPalette } from "../shared/utils.js";

export default function makePieChart(data, canvas) {
    // remove previous chart
    const chart = Chart.getChart(canvas);
    if (chart) chart.destroy();

    // Build the labels and data arrays dynamically
    const colors = randomPalette(data.size)
    const datasets = [{
        data: [...data.values()],
        backgroundColor: colors,
        borderColor: colors,
        borderWidth: 1
    }];

    const labels = [...data.keys()];

    const options = {
        responsive: false,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                position: 'right',
                labels: {
                    font: {
                        size: 10
                    }
                }
            }
        },
        // Hide slices with 0 count
        elements: {
            arc: {
                borderWidth: 1
            }
        }
    };

    return new Chart(canvas.getContext('2d'), {
        type: 'pie',
        data: {
            labels: labels,
            datasets: datasets
        },
        options: options
    });
}