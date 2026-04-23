// charts.js

document.addEventListener('DOMContentLoaded', () => {
    // Chart Defaults for Dark Theme
    Chart.defaults.color = '#94A3B8';
    Chart.defaults.font.family = "'Inter', sans-serif";

    // Torque vs RPM Chart (Line Chart)
    const ctxPerformance = document.getElementById('performanceChart').getContext('2d');
    
    // Gradient for line chart
    const gradientLine = ctxPerformance.createLinearGradient(0, 0, 0, 400);
    gradientLine.addColorStop(0, 'rgba(255, 87, 34, 0.5)'); // Accent orange with opacity
    gradientLine.addColorStop(1, 'rgba(255, 87, 34, 0.0)');

    window.performanceChartInstance = new Chart(ctxPerformance, {
        type: 'line',
        data: {
            labels: ['1000', '2000', '3000', '4000', '5000', '6000', '7000', '8000'],
            datasets: [{
                label: 'Torque (Nm)',
                data: [150, 220, 310, 450, 430, 380, 310, 250],
                borderColor: '#FF5722',
                backgroundColor: gradientLine,
                borderWidth: 3,
                tension: 0.4, // smooth curves
                fill: true,
                pointBackgroundColor: '#0F1014',
                pointBorderColor: '#FF5722',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(28, 30, 38, 0.9)',
                    titleColor: '#00E5FF',
                    bodyColor: '#E2E8F0',
                    borderColor: '#333848',
                    borderWidth: 1,
                    padding: 10
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: '#333848',
                        drawBorder: false
                    }
                },
                x: {
                    grid: {
                        display: false,
                        drawBorder: false
                    }
                }
            }
        }
    });

    // Stress Distribution Chart (Doughnut Chart)
    const ctxStress = document.getElementById('stressChart').getContext('2d');
    
    new Chart(ctxStress, {
        type: 'doughnut',
        data: {
            labels: ['Low Stress', 'Medium Stress', 'High Stress', 'Critical'],
            datasets: [{
                data: [45, 30, 15, 10],
                backgroundColor: [
                    '#10B981', // Green
                    '#00E5FF', // Cyan
                    '#FF5722', // Orange
                    '#EF4444'  // Red
                ],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true,
                        boxWidth: 8
                    }
                }
            }
        }
    });
});
