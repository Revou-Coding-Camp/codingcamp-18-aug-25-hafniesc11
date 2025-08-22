const addBtn = document.getElementById('add-btn');
const deleteAllBtn = document.getElementById('delete-all-btn');
const taskInput = document.getElementById('task-input');
const dateInput = document.getElementById('date-input');
const taskList = document.getElementById('task-list');
const filterSelect = document.getElementById('filter-select');

addBtn.addEventListener('click', () => {
  const task = taskInput.value.trim();
  const date = dateInput.value;

  if (task === "" || date === "") {
    alert("Please fill in task and due date..");
    return;
  }

  const row = document.createElement('tr');

  const taskCell = document.createElement('td');
  taskCell.textContent = task;

  const dateCell = document.createElement('td');
  dateCell.textContent = date;

  const statusCell = document.createElement('td');
  const statusSearch = document.createElement('search');
  statusSearch.textContent = "Pending";
  statusSearch.classList.add("status", "pending");

  statusSearch.addEventListener('click', () => {
    if (statusSearch.classList.contains("pending")) {
      statusSearch.textContent = "Completed";
      statusSearch.classList.remove("pending");
      statusSearch.classList.add("completed");
    } else {
      statusSearch.textContent = "Pending";
      statusSearch.classList.remove("completed");
      statusSearch.classList.add("pending");
    }
  });

  statusCell.appendChild(statusSearch);

  const actionCell = document.createElement('td');
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.addEventListener('click', () => row.remove());

  actionCell.appendChild(deleteBtn);

  row.appendChild(taskCell);
  row.appendChild(dateCell);
  row.appendChild(statusCell);
  row.appendChild(actionCell);

  if (taskList.children[0] && taskList.children[0].textContent.includes("No task found")) {
    taskList.innerHTML = "";
  }

  taskList.appendChild(row);

  taskInput.value = "";
  dateInput.value = "";
});

filterSelect.addEventListener('change', () => {
  const filterValue = filterSelect.value;
  const rows = taskList.querySelectorAll('tr');

  rows.forEach(row => {
    const statusSpan = row.querySelector('.status');
    if (!statusSpan) return;

    const statusClass = statusSpan.classList.contains('pending') ? "pending" : "completed";

    if (filterValue === "all") {
      row.style.display = "";
    } else if (filterValue === statusClass) {
      row.style.display = "";
    } else {
      row.style.display = "none";
    }
  });
});

deleteAllBtn.addEventListener('click', () => {
  taskList.innerHTML = `<tr><td colspan="4" style="text-align:center;">No task found</td></tr>`;
});

const footer = document.createElement("footer");
footer.innerHTML = "<span>&copy; 2025 Hafnie Saufa. All Rights Reserved</span>";

document.body.appendChild(footer);
