document.getElementById("preparedDate").textContent = new Date().toLocaleDateString();

const addBtn = document.getElementById("addEntryBtn");
const printBtn = document.getElementById("printBtn");
const reportTable = document.querySelector("#reportTable tbody");
const totalDeliveriesEl = document.getElementById("totalDeliveries");
const totalAmountEl = document.getElementById("totalAmount");
const preparedByInput = document.getElementById("preparedBy");
const checkedByInput = document.getElementById("checkedBy");
const footerPrint = document.getElementById("footerPrint");
const locationSearch = document.getElementById("locationSearch");
const locationList = document.getElementById("locationList");

let deliveryCount = 0;
let totalAmount = 0;

const locations = [
  "Luzon", "Visayas", "Mindanao", "Metro Manila", "Cebu", "Davao",
  "Palawan", "Iloilo", "Bacolod", "Zamboanga", "Baguio", "Tagaytay"
];

locationSearch.addEventListener("input", () => {
  const query = locationSearch.value.toLowerCase();
  locationList.innerHTML = "";
  if (!query) { locationList.style.display = "none"; return; }
  const matches = locations.filter(loc => loc.toLowerCase().includes(query));
  if (matches.length) {
    matches.forEach(match => {
      const li = document.createElement("li");
      li.textContent = match;
      li.addEventListener("click", () => {
        locationSearch.value = match;
        locationList.style.display = "none";
      });
      locationList.appendChild(li);
    });
    locationList.style.display = "block";
  } else locationList.style.display = "none";
});

document.addEventListener("click", e => {
  if (!e.target.closest(".location-container")) locationList.style.display = "none";
});

addBtn.addEventListener("click", () => {
  const batchDate = document.getElementById("batchDate").value;
  const name = document.getElementById("memberName").value.trim();
  const recipient = document.getElementById("recipient").value.trim();
  const tracking = document.getElementById("trackingNo").value.trim();
  const location = locationSearch.value.trim();
  const amount = parseFloat(document.getElementById("amount").value) || 0;
  const status = document.getElementById("status").value;
  const dateDelivered = document.getElementById("dateDelivered").value;
  const deliveryMethod = document.getElementById("deliveryMethod").value;

  if (!batchDate || !name || !recipient || !tracking || !location) {
    alert("Please fill out all required fields, including Location!");
    return;
  }

  deliveryCount++;
  totalAmount += amount;
  const formattedBatch = new Date(batchDate).toLocaleDateString();

  const newRow = reportTable.insertRow();
  newRow.innerHTML = `
    <td>${deliveryCount}</td>
    <td>${formattedBatch}</td>
    <td>${name}</td>
    <td>${recipient}</td>
    <td>${tracking}</td>
    <td>${location}</td>
    <td>₱${amount.toFixed(2)}</td>
    <td>${status}</td>
    <td>${dateDelivered || "-"}</td>
    <td>${deliveryMethod}</td>
    <td class="no-print"><button class="deleteBtn">Delete</button></td>
  `;

  updateTotals();
  document.querySelectorAll(".form-grid input, .form-grid select").forEach(el => el.value = "");
});

document.addEventListener("click", function (e) {
  if (e.target.classList.contains("deleteBtn")) {
    const row = e.target.closest("tr");
    const amountCell = row.children[6].textContent.replace("₱", "");
    const amountValue = parseFloat(amountCell) || 0;
    totalAmount -= amountValue;
    deliveryCount--;
    row.remove();
    renumberRows();
    updateTotals();
  }
});

function renumberRows() {
  const rows = reportTable.querySelectorAll("tr");
  let num = 1;
  rows.forEach(row => row.cells[0].textContent = num++);
}

function updateTotals() {
  totalDeliveriesEl.textContent = deliveryCount;
  totalAmountEl.textContent = totalAmount.toFixed(2);
}

printBtn.addEventListener("click", () => {
  const preparedBy = preparedByInput.value.trim() || "_________________";
  const checkedBy = checkedByInput.value.trim() || "_________________";

  footerPrint.innerHTML = `
    <p><strong>Prepared by:</strong> ${preparedBy}</p>
    <p><strong>Checked by:</strong> ${checkedBy}</p>
  `;

  window.print();

  window.onafterprint = () => { footerPrint.innerHTML = ""; };
});
