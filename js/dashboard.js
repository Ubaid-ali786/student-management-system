// Dashboard Functionality for College Project Website

document.addEventListener("DOMContentLoaded", function () {
  // Check if user is logged in
  checkAuth();

  // Initialize dashboard
  initDashboard();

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

  // Function to initialize dashboard
  function initDashboard() {
    // Set current date
    setCurrentDate();

    // Load dashboard stats
    loadDashboardStats();

    // Load recent activities
    loadRecentActivities();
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

  // Function to load dashboard statistics
  function loadDashboardStats() {
    // Get data from localStorage
    const projects = JSON.parse(localStorage.getItem("projects")) || [];
    const dataEntries = JSON.parse(localStorage.getItem("dataEntries")) || [];

    // Calculate stats
    const totalProjects = projects.length;
    const completedProjects = projects.filter(
      (p) => p.status === "Completed",
    ).length;
    const pendingProjects = projects.filter(
      (p) => p.status === "Pending",
    ).length;
    const totalData = dataEntries.length;

    // Update DOM elements
    document.getElementById("totalProjects").textContent = totalProjects;
    document.getElementById("completedProjects").textContent =
      completedProjects;
    document.getElementById("pendingProjects").textContent = pendingProjects;
    document.getElementById("totalData").textContent = totalData;
  }

  // Function to load recent activities
  function loadRecentActivities() {
    const activityList = document.getElementById("activityList");
    const activities = JSON.parse(localStorage.getItem("activities")) || [];

    // If no activities, show message
    if (activities.length === 0) {
      activityList.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-history"></i>
                    <h3>No activities yet</h3>
                    <p>Your recent activities will appear here once you start using the system.</p>
                </div>
            `;
      return;
    }

    // Sort activities by timestamp (newest first)
    activities.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    // Display only the 5 most recent activities
    const recentActivities = activities.slice(0, 5);

    // Clear activity list
    activityList.innerHTML = "";

    // Add activities to list
    recentActivities.forEach((activity) => {
      const activityItem = document.createElement("li");
      activityItem.className = "activity-item";

      // Determine icon and color based on activity type
      let iconClass = "fas fa-info-circle";
      let iconColor = "create";

      if (activity.type === "create") {
        iconClass = "fas fa-plus-circle";
        iconColor = "create";
      } else if (activity.type === "update") {
        iconClass = "fas fa-edit";
        iconColor = "update";
      } else if (activity.type === "delete") {
        iconClass = "fas fa-trash";
        iconColor = "delete";
      } else if (activity.type === "read") {
        iconClass = "fas fa-eye";
        iconColor = "read";
      }

      // Format timestamp
      const timeAgo = getTimeAgo(activity.timestamp);

      activityItem.innerHTML = `
                <div class="activity-icon ${iconColor}">
                    <i class="${iconClass}"></i>
                </div>
                <div class="activity-details">
                    <h4>${activity.title}</h4>
                    <p>${activity.description}</p>
                </div>
                <div class="activity-time">${timeAgo}</div>
            `;

      activityList.appendChild(activityItem);
    });
  }

  // Function to calculate time ago
  function getTimeAgo(timestamp) {
    const now = new Date();
    const past = new Date(timestamp);
    const diffInSeconds = Math.floor((now - past) / 1000);

    if (diffInSeconds < 60) {
      return "Just now";
    } else if (diffInSeconds < 3600) {
      const minutes = Math.floor(diffInSeconds / 60);
      return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;
    } else if (diffInSeconds < 86400) {
      const hours = Math.floor(diffInSeconds / 3600);
      return `${hours} hour${hours > 1 ? "s" : ""} ago`;
    } else if (diffInSeconds < 604800) {
      const days = Math.floor(diffInSeconds / 86400);
      return `${days} day${days > 1 ? "s" : ""} ago`;
    } else {
      return past.toLocaleDateString();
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

  // Add sample data if none exists
  function initializeSampleData() {
    // Check if projects data exists
    if (!localStorage.getItem("projects")) {
      const sampleProjects = [
        {
          id: 1,
          title: "Web Development Project",
          status: "Completed",
          description: "College website redesign",
          createdAt: "2023-10-15",
        },
        {
          id: 2,
          title: "Database Management System",
          status: "Pending",
          description: "Student records system",
          createdAt: "2023-10-20",
        },
        {
          id: 3,
          title: "Mobile App UI Design",
          status: "In Progress",
          description: "E-learning application",
          createdAt: "2023-10-25",
        },
      ];
      localStorage.setItem("projects", JSON.stringify(sampleProjects));
    }

    // Check if activities data exists
    if (!localStorage.getItem("activities")) {
      const sampleActivities = [
        {
          type: "create",
          title: "New project created",
          description: "Web Development Project added",
          timestamp: new Date(Date.now() - 3600000).toISOString(),
        },
        {
          type: "update",
          title: "Project updated",
          description: "Database Management System modified",
          timestamp: new Date(Date.now() - 7200000).toISOString(),
        },
        {
          type: "read",
          title: "Data viewed",
          description: "Viewed all projects",
          timestamp: new Date(Date.now() - 10800000).toISOString(),
        },
        {
          type: "create",
          title: "New data entry",
          description: "Added student information",
          timestamp: new Date(Date.now() - 14400000).toISOString(),
        },
        {
          type: "delete",
          title: "Data deleted",
          description: "Removed test entry",
          timestamp: new Date(Date.now() - 18000000).toISOString(),
        },
      ];
      localStorage.setItem("activities", JSON.stringify(sampleActivities));
    }
  }

  // Initialize sample data on first load
  initializeSampleData();
});
