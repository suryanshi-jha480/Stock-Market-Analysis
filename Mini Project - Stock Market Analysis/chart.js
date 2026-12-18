let chart;
let currentStock = "AAPL";
let currentRange = "1mo";

async function drawChart(stockName, range = "1mo") {
    const response = await fetch(
        "https://stock-market-api-k9vl.onrender.com/api/stocksdata"
    );

    const result = await response.json();

    const stockData = result.stocksData[0][stockName][range];

    const labels = stockData.timeStamp.map(ts =>
        new Date(ts * 1000).toLocaleDateString()
    );

    const values = stockData.value;

    const ctx = document.getElementById("stockChart").getContext("2d");

    if (chart) {
        chart.destroy();
    }

    const verticalLinePlugin = {
  id: "verticalLine",
  afterDraw(chart) {
    const active = chart.tooltip?._active;

    if (active && active.length) {
      const ctx = chart.ctx;
      const point = active[0];

      const x = point.element.x;

      const top = chart.chartArea.top + 20; 
      const bottom = chart.chartArea.bottom - 40; 

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x, top);
      ctx.lineTo(x, bottom);

      ctx.lineWidth = 1;
      ctx.strokeStyle = "white";
      ctx.stroke();
      ctx.restore();
    }
  }
};

    chart = new Chart(ctx, {
        type: "line",
        data: {
            labels: labels,
            datasets: [{
                label: stockName,
                data: values,
                borderColor: "green",
                borderWidth: 3,
                fill: false,
                pointRadius: 0,
            pointHoverRadius: 8
            }]
        },
        options: {
        responsive: true,
        interaction: {
            mode: "index",
            intersect: false
        },
        scales: {
    x: {
        display: false
    },
    y: {
        display: false
    }
},
        plugins: {
      legend: {
        display: false
      },
      tooltip: {
        enabled: true,
        backgroundColor: "transparent",
        titleColor: "#fff",
        bodyColor: "#fff",
        callbacks: {
          title: function(context) {
            return labels[context[0].dataIndex];
          },
          label: function(context) {
            return `${stockName}: ${context.parsed.y}`;
          }
        }
      }
    }
},
   plugins: [verticalLinePlugin]
    });
}


document.querySelector(".month1").addEventListener("click", () => {
    currentRange = "1mo";
    drawChart(currentStock, currentRange);
});

document.querySelector(".month3").addEventListener("click", () => {
    currentRange = "3mo";
    drawChart(currentStock, currentRange);
});

document.querySelector(".year1").addEventListener("click", () => {
    currentRange = "1y";
    drawChart(currentStock, currentRange);
});

document.querySelector(".year5").addEventListener("click", () => {
    currentRange = "5y";
    drawChart(currentStock, currentRange);
});

drawChart("AAPL")