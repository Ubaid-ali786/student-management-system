// Data Management (CRUD) for College Project Website

document.addEventListener("DOMContentLoaded", function () {
  // Check if user is logged in
  checkAuth();

  // DOM Elements
  const addDataBtn = document.getElementById("addDataBtn");
  const dataModal = document.getElementById("dataModal");
  const deleteModal = document.getElementById("deleteModal");
  const closeModal = document.getElementById("closeModal");
  const closeDeleteModal = document.getElementById("closeDeleteModal");
  const cancelBtn = document.getElementById("cancelBtn");
  const cancelDeleteBtn = document.getElementById("cancelDeleteBtn");
  const dataForm = document.getElementById("dataForm");
  const tableBody = document.getElementById("tableBody");
  const searchInput = document.getElementById("searchInput");
  const refreshBtn = document.getElementById("refreshBtn");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const showingCount = document.getElementById("showingCount");
  const totalCount = document.getElementById("totalCount");

  // State variables
  let currentData = [];
  let filteredData = [];
  let currentPage = 1;
  const itemsPerPage = 5;
  let itemToDelete = null;

  // Initialize data management
  initDataManager();

  // Event Listeners
  if (addDataBtn) {
    addDataBtn.addEventListener("click", () => openModal());
  }

  if (closeModal) {
    closeModal.addEventListener("click", () => closeDataModal());
  }

  if (closeDeleteModal) {
    closeDeleteModal.addEventListener("click", () => closeDeleteConfirmation());
  }

  if (cancelBtn) {
    cancelBtn.addEventListener("click", () => closeDataModal());
  }

  if (cancelDeleteBtn) {
    cancelDeleteBtn.addEventListener("click", () => closeDeleteConfirmation());
  }

  if (dataForm) {
    dataForm.addEventListener("submit", handleFormSubmit);
  }

  if (searchInput) {
    searchInput.addEventListener("input", handleSearch);
  }

  if (refreshBtn) {
    refreshBtn.addEventListener("click", loadData);
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", goToPreviousPage);
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", goToNextPage);
  }

  // Logout functionality
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function (e) {
      e.preventDefault();
      logoutUser();
    });
  }

  // Function to check authentication
  function checkAuth() {
    const userSession =
      JSON.parse(localStorage.getItem("userSession")) ||
      JSON.parse(sessionStorage.getItem("userSession"));

    // Redirect to login if not authenticated
    if (!userSession || !userSession.isLoggedIn) {
      window.location.href = "index.html";
      return;
    }

    // Display username
    const usernameDisplay = document.getElementById("usernameDisplay");
    const userAvatar = document.getElementById("userAvatar");

    if (usernameDisplay) {
      usernameDisplay.textContent = userSession.username;
    }

    if (userAvatar) {
      userAvatar.textContent = userSession.username.charAt(0).toUpperCase();
    }
  }

  // Function to initialize data manager
  function initDataManager() {
    // Set current date
    setCurrentDate();

    // Load data from localStorage
    loadData();
  }

  // Function to set current date
  function setCurrentDate() {
    const dateElement = document.getElementById("currentDate");
    if (dateElement) {
      const now = new Date();
      const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      };
      dateElement.textContent = now.toLocaleDateString("en-US", options);
    }
  }

  // Function to load data from localStorage
  function loadData() {
    currentData = JSON.parse(localStorage.getItem("dataEntries")) || [];

    // If no data exists, initialize with sample data
    if (currentData.length === 0) {
      initializeSampleData();
      currentData = JSON.parse(localStorage.getItem("dataEntries")) || [];
    }

    filteredData = [...currentData];
    currentPage = 1;
    renderTable();
    updatePagination();
  }

  // Function to initialize sample data
  function initializeSampleData() {
    const sampleData = [
      {
        id: 1,
        title: "Web Development Project",
        category: "Project",
        status: "Completed",
        description: "A complete college website redesign with modern UI/UX",
        tags: ["web", "design", "college"],
        createdAt: "2023-10-15",
        createdBy: "student",
      },
      {
        id: 2,
        title: "Database Management System",
        category: "Project",
        status: "In Progress",
        description: "Student records management system with CRUD operations",
        tags: ["database", "management", "system"],
        createdAt: "2023-10-20",
        createdBy: "student",
      },
      {
        id: 3,
        title: "Mobile App UI Design",
        category: "Assignment",
        status: "Pending",
        description: "E-learning application UI design for mobile devices",
        tags: ["mobile", "ui", "design"],
        createdAt: "2023-10-25",
        createdBy: "student",
      },
      {
        id: 4,
        title: "Research Paper on AI",
        category: "Research",
        status: "Completed",
        description:
          "Research paper on artificial intelligence applications in education",
        tags: ["research", "ai", "education"],
        createdAt: "2023-10-10",
        createdBy: "student",
      },
      {
        id: 5,
        title: "Network Security Lab",
        category: "Lab Work",
        status: "On Hold",
        description: "Practical lab work on network security protocols",
        tags: ["network", "security", "lab"],
        createdAt: "2023-10-30",
        createdBy: "student",
      },
      {
        id: 6,
        title: "Data Structures Assignment",
        category: "Assignment",
        status: "Completed",
        description: "Implementation of various data structures in Java",
        tags: ["data structures", "java", "assignment"],
        createdAt: "2023-10-05",
        createdBy: "student",
      },
      {
        id: 7,
        title: "Software Engineering Project",
        category: "Project",
        status: "In Progress",
        description: "Agile development of a student management system",
        tags: ["software", "engineering", "agile"],
        createdAt: "2023-11-01",
        createdBy: "student",
      },
      {
        id: 8,
        title: "Cloud Computing Research",
        category: "Research",
        status: "Pending",
        description: "Comparative study of cloud service providers",
        tags: ["cloud", "research", "comparison"],
        createdAt: "2023-11-05",
        createdBy: "student",
      },
    ];

    localStorage.setItem("dataEntries", JSON.stringify(sampleData));

    // Initialize activities if not exists
    if (!localStorage.getItem("activities")) {
      const sampleActivities = [
        {
          type: "create",
          title: "Sample data initialized",
          description: "Added 8 sample data entries",
          timestamp: new Date().toISOString(),
        },
      ];
      localStorage.setItem("activities", JSON.stringify(sampleActivities));
    }
  }

  // Function to render data table
  function renderTable() {
    if (!tableBody) return;

    // Calculate pagination
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pageData = filteredData.slice(startIndex, endIndex);

    // Clear table body
    tableBody.innerHTML = "";

    if (pageData.length === 0) {
      tableBody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align: center; padding: 3rem;">
                        <div class="empty-state">
                            <i class="fas fa-database"></i>
                            <h3>No data found</h3>
                            <p>${filteredData.length === 0 ? 'No data entries available. Click "Add New Data" to create one.' : "No results match your search."}</p>
                        </div>
                    </td>
                </tr>
            `;
      return;
    }

    // Add rows to table
    pageData.forEach((item) => {
      const row = document.createElement("tr");

      // Determine status badge color
      let badgeClass = "badge-warning";
      if (item.status === "Completed") badgeClass = "badge-success";
      if (item.status === "In Progress") badgeClass = "badge-info";
      if (item.status === "On Hold") badgeClass = "badge-danger";

      row.innerHTML = `
                <td>${item.id}</td>
                <td><strong>${item.title}</strong></td>
                <td>${item.category}</td>
                <td><span class="badge ${badgeClass}">${item.status}</span></td>
                <td>${formatDate(item.createdAt)}</td>
                <td>
                    <div class="d-flex gap-1">
                        <button class="btn btn-outline btn-sm view-btn" data-id="${item.id}">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn btn-outline btn-sm edit-btn" data-id="${item.id}">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-outline btn-sm delete-btn" data-id="${item.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            `;

      tableBody.appendChild(row);
    });

    // Add event listeners to action buttons
    document.querySelectorAll(".view-btn").forEach((btn) => {
      btn.addEventListener("click", (e) =>
        viewData(e.target.closest(".view-btn").dataset.id),
      );
    });

    document.querySelectorAll(".edit-btn").forEach((btn) => {
      btn.addEventListener("click", (e) =>
        editData(e.target.closest(".edit-btn").dataset.id),
      );
    });

    document.querySelectorAll(".delete-btn").forEach((btn) => {
      btn.addEventListener("click", (e) =>
        confirmDelete(e.target.closest(".delete-btn").dataset.id),
      );
    });

    // Update counts
    showingCount.textContent = pageData.length;
    totalCount.textContent = filteredData.length;
  }

  // Function to update pagination controls
  function updatePagination() {
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);

    // Update button states
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages || totalPages === 0;
  }

  // Function to go to previous page
  function goToPreviousPage() {
    if (currentPage > 1) {
      currentPage--;
      renderTable();
      updatePagination();
    }
  }

  // Function to go to next page
  function goToNextPage() {
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);

    if (currentPage < totalPages) {
      currentPage++;
      renderTable();
      updatePagination();
    }
  }

  // Function to handle search
  function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();

    if (searchTerm === "") {
      filteredData = [...currentData];
    } else {
      filteredData = currentData.filter(
        (item) =>
          item.title.toLowerCase().includes(searchTerm) ||
          item.category.toLowerCase().includes(searchTerm) ||
          item.description.toLowerCase().includes(searchTerm) ||
          item.tags?.some((tag) => tag.toLowerCase().includes(searchTerm)),
      );
    }

    currentPage = 1;
    renderTable();
    updatePagination();
  }

  // Function to open modal for adding/editing data
  function openModal(entryId = null) {
    const modalTitle = document.getElementById("modalTitle");
    const entryIdField = document.getElementById("entryId");
    const entryTitle = document.getElementById("entryTitle");
    const entryCategory = document.getElementById("entryCategory");
    const entryStatus = document.getElementById("entryStatus");
    const entryDescription = document.getElementById("entryDescription");
    const entryTags = document.getElementById("entryTags");

    if (entryId) {
      // Edit mode
      modalTitle.textContent = "Edit Data Entry";
      const entry = currentData.find((item) => item.id === parseInt(entryId));

      if (entry) {
        entryIdField.value = entry.id;
        entryTitle.value = entry.title;
        entryCategory.value = entry.category;
        entryStatus.value = entry.status;
        entryDescription.value = entry.description || "";
        entryTags.value = entry.tags ? entry.tags.join(", ") : "";
      }
    } else {
      // Add mode
      modalTitle.textContent = "Add New Data";
      entryIdField.value = "";
      entryTitle.value = "";
      entryCategory.value = "";
      entryStatus.value = "Pending";
      entryDescription.value = "";
      entryTags.value = "";
    }

    dataModal.style.display = "flex";
  }

  // Function to close data modal
  function closeDataModal() {
    dataModal.style.display = "none";
    dataForm.reset();
  }

  // Function to handle form submission
  function handleFormSubmit(e) {
    e.preventDefault();

    const entryId = document.getElementById("entryId").value;
    const entryTitle = document.getElementById("entryTitle").value.trim();
    const entryCategory = document.getElementById("entryCategory").value;
    const entryStatus = document.getElementById("entryStatus").value;
    const entryDescription = document
      .getElementById("entryDescription")
      .value.trim();
    const entryTags = document
      .getElementById("entryTags")
      .value.split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag !== "");

    // Validate form
    if (!entryTitle || !entryCategory) {
      showAlert("Please fill in all required fields", "error");
      return;
    }

    // Get current user
    const userSession =
      JSON.parse(localStorage.getItem("userSession")) ||
      JSON.parse(sessionStorage.getItem("userSession"));
    const username = userSession ? userSession.username : "Unknown";

    if (entryId) {
      // Update existing entry
      const index = currentData.findIndex(
        (item) => item.id === parseInt(entryId),
      );

      if (index !== -1) {
        currentData[index] = {
          ...currentData[index],
          title: entryTitle,
          category: entryCategory,
          status: entryStatus,
          description: entryDescription,
          tags: entryTags,
          updatedAt: new Date().toISOString().split("T")[0],
        };

        // Add activity
        addActivity(
          "update",
          `Data updated: ${entryTitle}`,
          `Updated data entry with ID ${entryId}`,
        );

        showAlert("Data updated successfully!", "success");
      }
    } else {
      // Create new entry
      const newId =
        currentData.length > 0
          ? Math.max(...currentData.map((item) => item.id)) + 1
          : 1;
      const newEntry = {
        id: newId,
        title: entryTitle,
        category: entryCategory,
        status: entryStatus,
        description: entryDescription,
        tags: entryTags,
        createdAt: new Date().toISOString().split("T")[0],
        createdBy: username,
      };

      currentData.push(newEntry);

      // Add activity
      addActivity(
        "create",
        `New data created: ${entryTitle}`,
        `Created new data entry with ID ${newId}`,
      );

      showAlert("Data added successfully!", "success");
    }

    // Save to localStorage
    localStorage.setItem("dataEntries", JSON.stringify(currentData));

    // Close modal and refresh table
    closeDataModal();
    loadData();
  }

  // Function to view data details
  function viewData(entryId) {
    const entry = currentData.find((item) => item.id === parseInt(entryId));

    if (entry) {
      // Create a modal for viewing details
      const viewModal = document.createElement("div");
      viewModal.className = "modal";
      viewModal.style.display = "flex";

      viewModal.innerHTML = `
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>${entry.title}</h3>
                        <button class="close-modal" onclick="this.closest('.modal').style.display='none'">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div class="mb-3">
                            <strong>ID:</strong> ${entry.id}<br>
                            <strong>Category:</strong> ${entry.category}<br>
                            <strong>Status:</strong> <span class="badge ${getStatusBadgeClass(entry.status)}">${entry.status}</span><br>
                            <strong>Created:</strong> ${formatDate(entry.createdAt)}<br>
                            ${entry.updatedAt ? `<strong>Updated:</strong> ${formatDate(entry.updatedAt)}<br>` : ""}
                            <strong>Created By:</strong> ${entry.createdBy}
                        </div>
                        
                        <div class="mb-3">
                            <strong>Description:</strong>
                            <p>${entry.description || "No description provided."}</p>
                        </div>
                        
                        ${
                          entry.tags && entry.tags.length > 0
                            ? `
                        <div>
                            <strong>Tags:</strong>
                            <div class="d-flex gap-1 mt-1">
                                ${entry.tags.map((tag) => `<span class="badge">${tag}</span>`).join("")}
                            </div>
                        </div>
                        `
                            : ""
                        }
                    </div>
                    <div class="modal-footer">
                        <button class="btn" onclick="this.closest('.modal').style.display='none'">Close</button>
                    </div>
                </div>
            `;

      document.body.appendChild(viewModal);

      // Add activity
      addActivity(
        "read",
        `Data viewed: ${entry.title}`,
        `Viewed data entry with ID ${entryId}`,
      );
    }
  }

  // Function to edit data
  function editData(entryId) {
    openModal(entryId);
  }

  // Function to confirm delete
  function confirmDelete(entryId) {
    const entry = currentData.find((item) => item.id === parseInt(entryId));

    if (entry) {
      itemToDelete = entryId;
      document.getElementById("deleteItemTitle").textContent = entry.title;
      deleteModal.style.display = "flex";
    }
  }

  // Function to close delete confirmation
  function closeDeleteConfirmation() {
    deleteModal.style.display = "none";
    itemToDelete = null;
  }

  // Function to handle delete confirmation
  document
    .getElementById("confirmDeleteBtn")
    .addEventListener("click", function () {
      if (itemToDelete) {
        deleteData(itemToDelete);
        closeDeleteConfirmation();
      }
    });

  // Function to delete data
  function deleteData(entryId) {
    const entry = currentData.find((item) => item.id === parseInt(entryId));

    if (entry) {
      // Remove from array
      currentData = currentData.filter((item) => item.id !== parseInt(entryId));

      // Save to localStorage
      localStorage.setItem("dataEntries", JSON.stringify(currentData));

      // Add activity
      addActivity(
        "delete",
        `Data deleted: ${entry.title}`,
        `Deleted data entry with ID ${entryId}`,
      );

      showAlert("Data deleted successfully!", "success");

      // Refresh table
      loadData();
    }
  }

  // Function to add activity
  function addActivity(type, title, description) {
    const activities = JSON.parse(localStorage.getItem("activities")) || [];

    activities.push({
      type: type,
      title: title,
      description: description,
      timestamp: new Date().toISOString(),
    });

    localStorage.setItem("activities", JSON.stringify(activities));
  }

  // Function to show alert
  function showAlert(message, type) {
    // Remove any existing alerts
    const existingAlert = document.querySelector(".alert");
    if (existingAlert) {
      existingAlert.remove();
    }

    // Create alert element
    const alertDiv = document.createElement("div");
    alertDiv.className = `alert alert-${type}`;

    // Set icon based on alert type
    let icon = "info-circle";
    if (type === "success") icon = "check-circle";
    if (type === "error") icon = "exclamation-circle";

    alertDiv.innerHTML = `
            <i class="fas fa-${icon}"></i>
            <span>${message}</span>
        `;

    // Add alert to page
    const mainContent = document.querySelector(".main-content");
    if (mainContent) {
      mainContent.insertBefore(alertDiv, mainContent.firstChild);
    }

    // Remove alert after 5 seconds
    setTimeout(() => {
      if (alertDiv.parentNode) {
        alertDiv.remove();
      }
    }, 5000);
  }

  // Function to format date
  function formatDate(dateString) {
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  }

  // Function to get status badge class
  function getStatusBadgeClass(status) {
    switch (status) {
      case "Completed":
        return "badge-success";
      case "In Progress":
        return "badge-info";
      case "On Hold":
        return "badge-danger";
      default:
        return "badge-warning";
    }
  }

  // Function to logout user
  function logoutUser() {
    // Clear session storage
    sessionStorage.removeItem("userSession");

    // Clear local storage if "Remember me" was not checked
    const userSession = JSON.parse(localStorage.getItem("userSession"));
    if (userSession) {
      // Check if session has expired (24 hours)
      const loginTime = new Date(userSession.loginTime);
      const now = new Date();
      const hoursDiff = (now - loginTime) / (1000 * 60 * 60);

      if (hoursDiff > 24) {
        localStorage.removeItem("userSession");
      }
    }

    // Redirect to login page
    window.location.href = "index.html";
  }
});
