const STORAGE_KEY = "lifentory-mvp-state";

const initialState = {
  inventory: [
    {
      id: 1,
      name: "Eggs",
      category: "Food",
      icon: "🥚",
      quantity: "8 left",
      location: "Kitchen fridge",
      status: "expiring-soon",
      note: "Best by Apr 24",
    },
    {
      id: 2,
      name: "Laundry detergent",
      category: "Cleaning",
      icon: "🧴",
      quantity: "20%",
      location: "Laundry shelf",
      status: "low-stock",
      note: "Reorder before weekend wash",
    },
    {
      id: 3,
      name: "Ibuprofen",
      category: "Medication",
      icon: "💊",
      quantity: "1 bottle",
      location: "Hall cabinet",
      status: "ok",
      note: "Expires Jun 2026",
    },
    {
      id: 4,
      name: "Guest duvet set",
      category: "Bedding",
      icon: "🛏️",
      quantity: "2 sets",
      location: "Linen closet",
      status: "ok",
      note: "Last washed Apr 10",
    },
    {
      id: 5,
      name: "Dog food",
      category: "Pet",
      icon: "🐶",
      quantity: "1.5 bags",
      location: "Pantry bin",
      status: "ok",
      note: "Auto-ship every 4 weeks",
    },
    {
      id: 6,
      name: "Toner cartridges",
      category: "Office",
      icon: "🖨️",
      quantity: "1 spare",
      location: "Office cabinet",
      status: "ok",
      note: "For home office printer",
    },
    {
      id: 7,
      name: "Windshield washer fluid",
      category: "Vehicle",
      icon: "🚗",
      quantity: "Low",
      location: "Garage shelf",
      status: "low-stock",
      note: "Use before road trip",
    },
    {
      id: 8,
      name: "Winter coat",
      category: "Clothing",
      icon: "🧥",
      quantity: "1",
      location: "Bedroom closet",
      status: "ok",
      note: "Dry clean before storage",
    },
    {
      id: 9,
      name: "Electric kettle",
      category: "Appliances",
      icon: "☕",
      quantity: "1",
      location: "Kitchen counter",
      status: "ok",
      note: "Descale monthly",
    },
    {
      id: 10,
      name: "Paper towels",
      category: "Bathroom",
      icon: "🧻",
      quantity: "2 rolls",
      location: "Guest bath cabinet",
      status: "low-stock",
      note: "Restock multipack",
    },
  ],
  maintenance: [
    {
      id: 1,
      title: "Deep clean kitchen appliances",
      type: "Chore",
      due: "2026-04-23",
      cadence: "Monthly",
      note: "Fridge shelves, microwave, toaster tray",
    },
    {
      id: 2,
      title: "Oil change and tire rotation",
      type: "Vehicle service",
      due: "2026-05-03",
      cadence: "Every 5,000 miles",
      note: "Honda CR-V currently at 67,480 miles",
    },
    {
      id: 3,
      title: "Primary care follow-up",
      type: "Doctor visit",
      due: "2026-05-08",
      cadence: "Quarterly",
      note: "Bring updated medication list",
    },
    {
      id: 4,
      title: "Wash and rotate bedding",
      type: "Chore",
      due: "2026-04-26",
      cadence: "Biweekly",
      note: "Master bedroom and guest room",
    },
  ],
  reminders: [
    {
      id: 1,
      title: "Prescription refill reminder",
      date: "2026-04-22",
      detail: "Refill allergy medication before current pack runs out.",
    },
    {
      id: 2,
      title: "Pet flea prevention",
      date: "2026-04-25",
      detail: "Apply monthly treatment to Luna.",
    },
    {
      id: 3,
      title: "Replace HVAC filter",
      date: "2026-04-28",
      detail: "Keep spare filter in garage inventory.",
    },
  ],
  calendar: [
    {
      id: 1,
      title: "Dentist cleaning",
      datetime: "2026-04-24T09:30",
      type: "Health",
    },
    {
      id: 2,
      title: "Trash and recycling pickup",
      datetime: "2026-04-22T07:00",
      type: "Home",
    },
    {
      id: 3,
      title: "Vet appointment",
      datetime: "2026-04-27T16:15",
      type: "Pet",
    },
    {
      id: 4,
      title: "Car wash and vacuum",
      datetime: "2026-04-26T11:00",
      type: "Vehicle",
    },
  ],
  todos: [
    {
      id: 1,
      text: "Buy detergent and paper towels",
      done: false,
    },
    {
      id: 2,
      text: "Log pantry restock after grocery trip",
      done: false,
    },
    {
      id: 3,
      text: "Upload vehicle insurance renewal date",
      done: true,
    },
  ],
};

let state = loadState();
let activeCategory = "All";
let searchTerm = "";

const statsGrid = document.getElementById("statsGrid");
const filterPills = document.getElementById("filterPills");
const inventoryCount = document.getElementById("inventoryCount");
const inventoryList = document.getElementById("inventoryList");
const attentionList = document.getElementById("attentionList");
const maintenanceList = document.getElementById("maintenanceList");
const calendarList = document.getElementById("calendarList");
const reminderList = document.getElementById("reminderList");
const todoList = document.getElementById("todoList");
const searchInput = document.getElementById("searchInput");
const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const resetDataButton = document.getElementById("resetDataButton");
const focusExpiringButton = document.getElementById("focusExpiringButton");
const emptyStateTemplate = document.getElementById("emptyStateTemplate");

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    return structuredClone(initialState);
  }

  try {
    return JSON.parse(saved);
  } catch {
    return structuredClone(initialState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function daysUntil(dateText) {
  const today = new Date("2026-04-21T00:00:00");
  const target = new Date(dateText);
  const diff = target.getTime() - today.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function formatDate(dateText) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(new Date(dateText));
}

function formatDateTime(dateTimeText) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(dateTimeText));
}

function categoryList() {
  const categories = new Set(state.inventory.map((item) => item.category));
  return ["All", ...Array.from(categories).sort()];
}

function statusPill(status) {
  if (status === "expiring-soon") {
    return `<span class="pill warning">Expiring soon</span>`;
  }
  if (status === "low-stock") {
    return `<span class="pill danger">Low stock</span>`;
  }
  return `<span class="pill">On track</span>`;
}

function filteredInventory() {
  return state.inventory.filter((item) => {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm) ||
      item.location.toLowerCase().includes(searchTerm) ||
      item.note.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });
}

function renderStats() {
  const expiringSoon = state.inventory.filter((item) => item.status === "expiring-soon").length;
  const lowStock = state.inventory.filter((item) => item.status === "low-stock").length;
  const dueThisWeek = state.maintenance.filter((item) => daysUntil(item.due) <= 7).length;
  const openTodos = state.todos.filter((item) => !item.done).length;

  statsGrid.innerHTML = [
    statCard(state.inventory.length, "Tracked items"),
    statCard(lowStock, "Low-stock products"),
    statCard(expiringSoon, "Expiring soon"),
    statCard(dueThisWeek + openTodos, "Needs action"),
  ].join("");
}

function statCard(value, label) {
  return `
    <div class="stat-card">
      <strong>${value}</strong>
      <span>${label}</span>
    </div>
  `;
}

function renderFilters() {
  filterPills.innerHTML = categoryList()
    .map(
      (category) => `
        <button class="filter-pill ${category === activeCategory ? "active" : ""}" data-category="${category}">
          ${category}
        </button>
      `
    )
    .join("");
}

function renderInventory() {
  const items = filteredInventory();
  inventoryCount.textContent = `${items.length} visible`;

  if (!items.length) {
    inventoryList.innerHTML = emptyStateTemplate.innerHTML;
    return;
  }

  inventoryList.innerHTML = items
    .map(
      (item) => `
        <article class="inventory-item">
          <div class="item-icon" aria-hidden="true">${item.icon}</div>
          <div>
            <div class="item-topline">
              <div>
                <strong>${item.name}</strong>
                <p class="item-meta">${item.category} • ${item.location}</p>
              </div>
              ${statusPill(item.status)}
            </div>
            <p class="supporting-text">${item.note}</p>
          </div>
          <div class="pill">${item.quantity}</div>
        </article>
      `
    )
    .join("");
}

function renderAttention() {
  const urgentItems = state.inventory.filter((item) => item.status !== "ok");

  if (!urgentItems.length) {
    attentionList.innerHTML = emptyStateTemplate.innerHTML;
    return;
  }

  attentionList.innerHTML = urgentItems
    .map(
      (item) => `
        <div class="attention-item">
          <div class="row-topline">
            <strong>${item.name}</strong>
            ${statusPill(item.status)}
          </div>
          <p class="supporting-text">${item.quantity} • ${item.note}</p>
        </div>
      `
    )
    .join("");
}

function renderMaintenance() {
  maintenanceList.innerHTML = state.maintenance
    .slice()
    .sort((a, b) => new Date(a.due) - new Date(b.due))
    .map((item) => {
      const days = daysUntil(item.due);
      const timingLabel = days <= 3 ? "Soon" : `${days} days`;
      const timingClass = days <= 3 ? "warning" : "";
      return `
        <div class="maintenance-item">
          <div class="row-topline">
            <div>
              <strong>${item.title}</strong>
              <p class="item-meta">${item.type} • ${item.cadence}</p>
            </div>
            <span class="pill ${timingClass}">${timingLabel}</span>
          </div>
          <p class="supporting-text">${formatDate(item.due)} • ${item.note}</p>
        </div>
      `;
    })
    .join("");
}

function renderCalendar() {
  calendarList.innerHTML = state.calendar
    .slice()
    .sort((a, b) => new Date(a.datetime) - new Date(b.datetime))
    .map(
      (item) => `
        <div class="calendar-item">
          <div class="row-topline">
            <strong>${item.title}</strong>
            <span class="pill">${item.type}</span>
          </div>
          <p class="supporting-text">${formatDateTime(item.datetime)}</p>
        </div>
      `
    )
    .join("");
}

function renderReminders() {
  reminderList.innerHTML = state.reminders
    .slice()
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .map((item) => {
      const days = daysUntil(item.date);
      return `
        <div class="reminder-item">
          <div class="row-topline">
            <strong>${item.title}</strong>
            <span class="pill ${days <= 2 ? "warning" : ""}">${days === 0 ? "Today" : `${days} days`}</span>
          </div>
          <p class="supporting-text">${formatDate(item.date)} • ${item.detail}</p>
        </div>
      `;
    })
    .join("");
}

function renderTodos() {
  if (!state.todos.length) {
    todoList.innerHTML = emptyStateTemplate.innerHTML;
    return;
  }

  todoList.innerHTML = state.todos
    .slice()
    .sort((a, b) => Number(a.done) - Number(b.done))
    .map(
      (item) => `
        <div class="todo-item">
          <div>
            <strong>${item.text}</strong>
            <p class="supporting-text">${item.done ? "Completed" : "Open"}</p>
          </div>
          <button type="button" data-todo-id="${item.id}">
            ${item.done ? "Reopen" : "Done"}
          </button>
        </div>
      `
    )
    .join("");
}

function renderApp() {
  renderStats();
  renderFilters();
  renderInventory();
  renderAttention();
  renderMaintenance();
  renderCalendar();
  renderReminders();
  renderTodos();
}

filterPills.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) {
    return;
  }

  activeCategory = button.dataset.category;
  renderFilters();
  renderInventory();
});

searchInput.addEventListener("input", (event) => {
  searchTerm = event.target.value.trim().toLowerCase();
  renderInventory();
});

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = todoInput.value.trim();
  if (!text) {
    return;
  }

  state.todos.unshift({
    id: Date.now(),
    text,
    done: false,
  });
  todoInput.value = "";
  saveState();
  renderStats();
  renderTodos();
});

todoList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-todo-id]");
  if (!button) {
    return;
  }

  const todoId = Number(button.dataset.todoId);
  state.todos = state.todos.map((item) =>
    item.id === todoId ? { ...item, done: !item.done } : item
  );
  saveState();
  renderStats();
  renderTodos();
});

resetDataButton.addEventListener("click", () => {
  state = structuredClone(initialState);
  activeCategory = "All";
  searchTerm = "";
  searchInput.value = "";
  saveState();
  renderApp();
});

focusExpiringButton.addEventListener("click", () => {
  activeCategory = "All";
  searchTerm = "";
  searchInput.value = "";
  renderInventory();
  renderFilters();
  inventoryList.scrollIntoView({ behavior: "smooth", block: "start" });
  inventoryList.querySelectorAll(".inventory-item").forEach((item) => {
    item.classList.remove("highlighted");
  });
  const highlightedItems = Array.from(inventoryList.querySelectorAll(".inventory-item")).filter((item) =>
    /Expiring soon|Low stock/.test(item.textContent)
  );

  highlightedItems.forEach((item) => {
    item.classList.add("highlighted");
  });
});

renderApp();
