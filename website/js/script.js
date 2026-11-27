// LPU CampusPulse - Simple JavaScript Logic

const STORAGE_KEY = "lpu_events_simple_v1";

// Default campus events shown on first load
const defaultEvents = [
  {
    id: 1,
    title: "Magnitude 2026: Annual Cultural & Music Fest",
    category: "Fest",
    date: "2026-12-05",
    time: "05:00 PM - 10:00 PM",
    venue: "Baldev Raj Mittal Unipolis",
    capacity: 200,
    registered: 168,
    image: "images/fest.jpeg",
    description: "LPU's flagship cultural evening with live bands, dance showcases, and food stalls."
  },
  {
    id: 2,
    title: "CodeStorm 24-Hour AI & Web Hackathon",
    category: "Competition",
    date: "2026-12-08",
    time: "09:00 AM - 09:00 AM (+1 Day)",
    venue: "Block 34, Coding Lab",
    capacity: 60,
    registered: 58,
    image: "images/classroom.jpg",
    description: "Build real-world software solutions in 24 hours with mentorship and cash prizes."
  },
  {
    id: 3,
    title: "Full-Stack Web & Cloud Workshop",
    category: "Workshop",
    date: "2026-12-11",
    time: "02:00 PM - 05:30 PM",
    venue: "Block 38, Room 204",
    capacity: 80,
    registered: 42,
    image: "images/classroom.jpg",
    description: "Hands-on session covering HTML5, CSS3, JavaScript, and GitHub Pages deployment."
  },
  {
    id: 4,
    title: "National Symposium on Startups & Venture Capital",
    category: "Seminar",
    date: "2026-12-14",
    time: "10:30 AM - 01:30 PM",
    venue: "Shanti Devi Mittal Auditorium",
    capacity: 150,
    registered: 95,
    image: "images/auditorium.jpg",
    description: "Keynote talks and Q&A panels with alumni founders and startup investors."
  },
  {
    id: 5,
    title: "CyberShield Capture-the-Flag (CTF) Arena",
    category: "Competition",
    date: "2026-12-18",
    time: "11:00 AM - 04:00 PM",
    venue: "Block 33, Cyber Lab 402",
    capacity: 40,
    registered: 40,
    image: "images/auditorium.jpg",
    description: "Competitive cybersecurity challenge testing web security and cryptography skills."
  },
  {
    id: 6,
    title: "LPU Inter-Hostel Basketball & Athletics Meet",
    category: "Sports",
    date: "2026-12-21",
    time: "07:30 AM - 05:00 PM",
    venue: "LPU Indoor Sports Complex",
    capacity: 120,
    registered: 64,
    image: "images/sports.webp",
    description: "Inter-hostel 3x3 basketball knockouts and 100m/400m track relays."
  }
];

// Load saved data from localStorage or use default data
function loadData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  return {
    events: defaultEvents,
    passes: []
  };
}

let appData = loadData();
let selectedCategory = "All";

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
}

// Pick an image based on event category
function getCategoryImage(category) {
  if (category === "Fest") return "images/fest.jpeg";
  if (category === "Sports") return "images/sports.webp";
  if (category === "Seminar") return "images/auditorium.jpg";
  return "images/classroom.jpg";
}

// Switch between Explore, My Passes, and Admin tabs
const tabButtons = document.querySelectorAll(".tab-btn");
const tabSections = document.querySelectorAll(".tab-section");

tabButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const targetTab = button.getAttribute("data-tab");

    tabButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });
    tabSections.forEach(function (sec) {
      sec.classList.remove("active");
    });

    button.classList.add("active");
    document.getElementById(targetTab + "-section").classList.add("active");
  });
});

// Render Event Cards
function renderEvents() {
  const grid = document.getElementById("eventsGrid");
  const searchText = document.getElementById("searchInput").value.toLowerCase();

  const filtered = appData.events.filter(function (ev) {
    const matchesCategory = selectedCategory === "All" || ev.category === selectedCategory;
    const matchesSearch =
      ev.title.toLowerCase().includes(searchText) ||
      ev.venue.toLowerCase().includes(searchText);
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '<div class="empty-msg">No events match your search or filter.</div>';
    return;
  }

  grid.innerHTML = filtered
    .map(function (ev) {
      const seatsLeft = ev.capacity - ev.registered;
      const percent = Math.min(100, Math.round((ev.registered / ev.capacity) * 100));
      const isFull = seatsLeft <= 0;

      return `
        <div class="event-card">
          <img src="${ev.image}" alt="${ev.title}" class="event-img" />
          <div class="event-body">
            <span class="badge">${ev.category}</span>
            <h3>${ev.title}</h3>
            <div class="event-meta">
              <p><strong>Date:</strong> ${ev.date} (${ev.time})</p>
              <p><strong>Venue:</strong> ${ev.venue}</p>
            </div>
            <p class="event-desc">${ev.description}</p>

            <div class="seat-info">
              <div class="seat-text">
                <span>${ev.registered} / ${ev.capacity} Registered</span>
                <span>${isFull ? "Full" : seatsLeft + " seats left"}</span>
              </div>
              <div class="progress-bar">
                <div class="progress-fill ${isFull ? "full" : ""}" style="width: ${percent}%"></div>
              </div>
            </div>

            <button
              class="btn-primary full-width"
              onclick="openRegisterModal(${ev.id})"
              ${isFull ? "disabled" : ""}
            >
              ${isFull ? "Registration Closed" : "Register Now"}
            </button>
          </div>
        </div>
      `;
    })
    .join("");
}

// Render My Passes Tab
function renderPasses() {
  const list = document.getElementById("passesList");
  document.getElementById("passCount").textContent = appData.passes.length;

  if (appData.passes.length === 0) {
    list.innerHTML = '<div class="empty-msg">You have not registered for any events yet.</div>';
    return;
  }

  list.innerHTML = appData.passes
    .map(function (pass) {
      return `
        <div class="pass-card">
          <p class="pass-id">PASS ID: ${pass.passId}</p>
          <h3>${pass.eventTitle}</h3>
          <div class="pass-details">
            <p><strong>Student:</strong> ${pass.studentName} (${pass.regNo})</p>
            <p><strong>Program:</strong> ${pass.program} - ${pass.year}</p>
            <p><strong>Date:</strong> ${pass.date} | ${pass.time}</p>
            <p><strong>Venue:</strong> ${pass.venue}</p>
            <p><strong>Seat No:</strong> #${pass.seatNumber}</p>
          </div>
          <div class="pass-actions">
            <button class="btn-secondary" onclick="window.print()">Print Pass</button>
            <button class="btn-danger" onclick="cancelPass('${pass.passId}')">Cancel Seat</button>
          </div>
        </div>
      `;
    })
    .join("");
}

// Render Admin Panel
function renderAdmin() {
  const tbody = document.getElementById("adminTableBody");

  let totalCapacity = 0;
  let totalRegistered = 0;

  appData.events.forEach(function (ev) {
    totalCapacity += ev.capacity;
    totalRegistered += ev.registered;
  });

  document.getElementById("statEvents").textContent = appData.events.length;
  document.getElementById("statCapacity").textContent = totalCapacity;
  document.getElementById("statRegistered").textContent = totalRegistered;

  tbody.innerHTML = appData.events
    .map(function (ev) {
      return `
        <tr>
          <td><strong>${ev.title}</strong></td>
          <td>${ev.category}</td>
          <td>${ev.date}</td>
          <td>${ev.venue}</td>
          <td>${ev.registered} / ${ev.capacity}</td>
          <td>
            <button class="btn-danger" onclick="deleteEvent(${ev.id})">Delete</button>
          </td>
        </tr>
      `;
    })
    .join("");
}

// Refresh all views
function renderAll() {
  renderEvents();
  renderPasses();
  renderAdmin();
}

// Search & Category Filter Listeners
document.getElementById("searchInput").addEventListener("input", renderEvents);

document.querySelectorAll(".filter-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    document.querySelectorAll(".filter-btn").forEach(function (b) {
      b.classList.remove("active");
    });
    btn.classList.add("active");
    selectedCategory = btn.getAttribute("data-category");
    renderEvents();
  });
});

// Registration Modal Functions
const registerModal = document.getElementById("registerModal");

function openRegisterModal(eventId) {
  const ev = appData.events.find(function (item) {
    return item.id === eventId;
  });
  if (!ev) return;

  document.getElementById("regEventId").value = ev.id;
  document.getElementById("regEventTitle").textContent = ev.title + " (" + ev.date + ")";
  registerModal.classList.add("open");
}

document.getElementById("closeRegModal").addEventListener("click", function () {
  registerModal.classList.remove("open");
});

document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const eventId = Number(document.getElementById("regEventId").value);
  const studentName = document.getElementById("studentName").value.trim();
  const regNo = document.getElementById("studentRegNo").value.trim();
  const email = document.getElementById("studentEmail").value.trim();
  const program = document.getElementById("studentProgram").value;
  const year = document.getElementById("studentYear").value;

  const ev = appData.events.find(function (item) {
    return item.id === eventId;
  });

  if (!ev || ev.registered >= ev.capacity) {
    alert("Sorry, this event is already full!");
    return;
  }

  // Prevent duplicate registration with the same LPU Reg No
  const alreadyRegistered = appData.passes.some(function (p) {
    return p.eventId === eventId && p.regNo === regNo;
  });

  if (alreadyRegistered) {
    alert("This Registration Number is already registered for this event.");
    return;
  }

  ev.registered += 1;

  const newPass = {
    passId: "LPU-" + Math.floor(10000 + Math.random() * 90000),
    eventId: ev.id,
    eventTitle: ev.title,
    date: ev.date,
    time: ev.time,
    venue: ev.venue,
    studentName: studentName,
    regNo: regNo,
    email: email,
    program: program,
    year: year,
    seatNumber: ev.registered
  };

  appData.passes.push(newPass);
  saveData();
  renderAll();

  this.reset();
  registerModal.classList.remove("open");
  alert("Registration confirmed! Your Pass ID is " + newPass.passId);
});

// Cancel Pass
function cancelPass(passId) {
  const passIndex = appData.passes.findIndex(function (p) {
    return p.passId === passId;
  });
  if (passIndex === -1) return;

  const pass = appData.passes[passIndex];
  const ev = appData.events.find(function (item) {
    return item.id === pass.eventId;
  });
  if (ev && ev.registered > 0) {
    ev.registered -= 1;
  }

  appData.passes.splice(passIndex, 1);
  saveData();
  renderAll();
}

// Admin: Add & Delete Event
const addEventModal = document.getElementById("addEventModal");

document.getElementById("openAddEventBtn").addEventListener("click", function () {
  addEventModal.classList.add("open");
});

document.getElementById("closeAddModal").addEventListener("click", function () {
  addEventModal.classList.remove("open");
});

document.getElementById("addEventForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const category = document.getElementById("newCategory").value;
  const newEvent = {
    id: Date.now(),
    title: document.getElementById("newTitle").value.trim(),
    category: category,
    date: document.getElementById("newDate").value,
    time: document.getElementById("newTime").value.trim(),
    venue: document.getElementById("newVenue").value.trim(),
    capacity: Number(document.getElementById("newCapacity").value),
    registered: 0,
    image: getCategoryImage(category),
    description: document.getElementById("newDescription").value.trim()
  };

  appData.events.unshift(newEvent);
  saveData();
  renderAll();

  this.reset();
  addEventModal.classList.remove("open");
});

function deleteEvent(eventId) {
  appData.events = appData.events.filter(function (ev) {
    return ev.id !== eventId;
  });
  appData.passes = appData.passes.filter(function (p) {
    return p.eventId !== eventId;
  });
  saveData();
  renderAll();
}

// Initial Render
renderAll();
