import Chart from "chart.js/auto";

let chartInstance = null;

export function renderInterestChart(visitors) {
  const canvas = document.getElementById("interestChart");
  if (!canvas) return;

  const counts = visitors.reduce((acc, visitor) => {
    const key = visitor.interes || "Sin interés";
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const labels = Object.keys(counts);
  const data = Object.values(counts);

  if (chartInstance) {
    chartInstance.destroy();
  }

  chartInstance = new Chart(canvas, {
    type: "bar",
    data: {
      labels: labels.length ? labels : ["Sin registros"],
      datasets: [
        {
          label: "Visitantes por interés",
          data: data.length ? data : [0],
          borderWidth: 1,
          borderRadius: 12,
          backgroundColor: ["#15803d", "#0f766e", "#2563eb", "#f59e0b", "#7c3aed"]
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          enabled: true
        }
      },
      scales: {
        x: {
          grid: {
            display: false
          }
        },
        y: {
          beginAtZero: true,
          ticks: {
            precision: 0
          }
        }
      }
    }
  });
}
