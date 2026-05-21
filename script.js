fetch("Table_Input.csv")
  .then(response => response.text())
  .then(csvText => {
    const rows = csvText.trim().split("\n").map(row => row.split(","));

    displayTable1(rows);
    processTable2(rows);
  })
  .catch(error => {
    console.error("Error loading Table_Input.csv:", error);
    document.getElementById("table1-container").innerHTML =
      "<p>Failed to load Table_Input.csv</p>";
  });

function displayTable1(rows) {
  const container = document.getElementById("table1-container");

  let html = "<table>";

  rows.forEach((row, rowIndex) => {
    html += "<tr>";

    row.forEach(cell => {
      if (rowIndex === 0) {
        html += `<th>${cell.trim()}</th>`;
      } else {
        html += `<td>${cell.trim()}</td>`;
      }
    });

    html += "</tr>";
  });

  html += "</table>";
  container.innerHTML = html;
}

function processTable2(rows) {
  const data = {};

  for (let i = 1; i < rows.length; i++) {
    const index = rows[i][0].trim();
    const value = Number(rows[i][1]);
    data[index] = value;
  }

  const alpha = data["A5"] + data["A20"];
  const beta = data["A15"] / data["A7"];
  const charlie = data["A13"] * data["A12"];

  const table2Rows = [
    ["Alpha", alpha],
    ["Beta", beta],
    ["Charlie", charlie]
  ];

  displayTable2(table2Rows);
}

function displayTable2(table2Rows) {
  const container = document.getElementById("table2-container");

  let html = `
    <table>
      <tr>
        <th>Category</th>
        <th>Value</th>
      </tr>
  `;

  table2Rows.forEach(row => {
    html += `
      <tr>
        <td>${row[0]}</td>
        <td>${row[1]}</td>
      </tr>
    `;
  });

  html += "</table>";
  container.innerHTML = html;
}