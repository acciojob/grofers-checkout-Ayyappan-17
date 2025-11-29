const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {
  // Select all price cells
  const prices = document.querySelectorAll(".prices");

  let total = 0;

  // Sum all numbers
  prices.forEach((priceCell) => {
    total += Number(priceCell.innerText);
  });

  // Create a new row for total
  const table = document.querySelector("table");
  const totalRow = document.createElement("tr");
  const totalCell = document.createElement("td");

  // Make cell span across the whole table width (optional)
  totalCell.colSpan = 2;

  totalCell.innerText = total;
  totalRow.appendChild(totalCell);

  // Append row to the table
  table.appendChild(totalRow);
};

getSumBtn.addEventListener("click", getSum);
