async function loadData() {
    const response = await fetch("/api/ethnicity");
    const data = await response.json();

    const grouped = {};
    const tableBody = document.querySelector("#dataTable tbody");

    data.results.forEach(area => {
        for (const [eth, val] of Object.entries(area.ethnicity)) {

            // Fill table
            const row = `
                <tr>
                    <td>${area.area_name}</td>
                    <td>${eth}</td>
                    <td>${(val * 100).toFixed(2)}%</td>
                </tr>`;
            tableBody.insertAdjacentHTML("beforeend", row);

            // Aggregate ethnicity totals
            grouped[eth] = (grouped[eth] || 0) + val;
        }
    });

    // Prepare chart data
    const labels = Object.keys(grouped);
    const values = Object.values(grouped).map(v => (v * 100).toFixed(2));

    const ctx = document.getElementById("ethnicityChart").getContext("2d");
    new Chart(ctx, {
        type: "bar",
        data: {
            labels: labels,
            datasets: [{
                label: "Total Ethnicity % Across All Areas",
                data: values
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false }
            }
        }
    });
}

loadData();
