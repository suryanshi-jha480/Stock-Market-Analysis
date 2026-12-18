const stocks = ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'PYPL', 'TSLA', 'JPM', 'NVDA', 'NFLX','DIS'];

const stockList = document.querySelector(".stockList");

stockList.style.display = "flex";
    stockList.innerHTML += ` 
    <div class="stock-item"  style="display:flex; align-items:center; gap:10px;">
    <button class="stock-btn">AAPL</button>
    <span style="color:white;">$03.953</span>
        <span style="color:green;">0.24%</span>
</div>

<div class="stock-item" style="display:flex; align-items:center; gap:10px;">
    <button class="stock-btn">MSFT</button>
    <span style="color:white;">
        $26.178</span>
        <span style="color:green;">0.33%</span>
</div>

<div class="stock-item" style="display:flex; align-items:center; gap:10px;">
    <button class="stock-btn">GOOGL</button>
    <span style="color:white;">
        $20.507</span>
        <span style="color:green;">0.21%</span>
</div>

<div class="stock-item" style="display:flex; align-items:center; gap:10px;">
    <button class="stock-btn">AMZN</button>
    <span style="color:white;">
        $15.064</span>
        <span style="color:green;">0.01%</span>
</div>

<div class="stock-item" style="display:flex; align-items:center; gap:10px;">
    <button class="stock-btn">PYPL</button>
    <span style="color:white;">
        $17.699</span>
        <span style="color:green;">0.10%</span>
</div>

<div class="stock-item" style="display:flex; align-items:center; gap:10px;">
    <button class="stock-btn">TSLA</button>
    <span style="color:white;">
        $14.129</span>
        <span style="color:red;">0.00%</span>
</div>

<div class="stock-item" style="display:flex; align-items:center; gap:10px;">
    <button class="stock-btn">JPM</button>
    <span style="color:white;">
        $98.108</span>
        <span style="color:green;">0.35%</span>
</div>

<div class="stock-item" style="display:flex; align-items:center; gap:10px;">
    <button class="stock-btn">NVDA</button>
    <span style="color:white;">
        $09.915</span>
        <span style="color:green;">0.19%</span>
</div>

<div class="stock-item" style="display:flex; align-items:center; gap:10px;">
    <button class="stock-btn">NFLX</button>
    <span style="color:white;">
        $46.654</span>
        <span style="color:red;">0.00%</span>
</div>

<div class="stock-item" style="display:flex; align-items:center; gap:10px;">
    <button class="stock-btn">DIS</button>
    <span style="color:white;">
        $53.563</span>
        <span style="color:green;">0.05%</span>
</div>

`;

const para = document.querySelector(".para");

async function getSummary(stockName) {
    try {
        const response = await fetch(
            "https://stock-market-api-k9vl.onrender.com/api/profiledata"
        );

        const data = await response.json();

        para.textContent =
            data.stocksProfileData[0][stockName].summary;

    } catch (error) {
        console.log(error);
    }
}
document.querySelectorAll(".stock-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        currentStock = btn.textContent.trim();
        getSummary(currentStock);
        drawChart(currentStock, currentRange);
    });
});

getSummary("AAPL");


