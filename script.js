const userContainer = document.getElementById("userContainer");
const reloadBtn = document.getElementById("reloadBtn");

// Function to display loading spinner
function showLoading() {
  userContainer.innerHTML = `
                <div class="loading">
                    <div class="spinner"></div>
                    <p>Loading user data...</p>
                </div>
            `;
}

// Function to display error message
function showError(message) {
  userContainer.innerHTML = `
                <div class="error">
                    <h2>⚠️ Error</h2>
                    <p>${message}</p>
                    <p style="margin-top: 10px; font-size: 0.9rem;">Please check your internet connection and try again.</p>
                </div>
            `;
}

// Function to fetch and display users
async function fetchUsers() {
  showLoading();
  reloadBtn.disabled = true;

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const users = await response.json();
    displayUsers(users);
  } catch (error) {
    console.error("Fetch error:", error);
    showError("Failed to fetch user data. " + error.message);
  } finally {
    reloadBtn.disabled = false;
  }
}

// Function to display users on the page
function displayUsers(users) {
  userContainer.innerHTML = "";

  users.forEach((user, index) => {
    const userCard = document.createElement("div");
    userCard.className = "user-card";
    userCard.style.animationDelay = `${index * 0.1}s`;

    userCard.innerHTML = `
                    <h2>${user.name}</h2>
                    <div class="user-info">
                        <strong>Email:</strong>
                        <span>${user.email}</span>
                    </div>
                    <div class="user-info">
                        <strong>Username:</strong>
                        <span>@${user.username}</span>
                    </div>
                    <div class="user-info">
                        <strong>Phone:</strong>
                        <span>${user.phone}</span>
                    </div>
                    <div class="address-section">
                        <h3>📍 Address</h3>
                        <div class="address-details">
                            ${user.address.street}, ${user.address.suite}<br>
                            ${user.address.city}, ${user.address.zipcode}
                        </div>
                    </div>
                `;

    userContainer.appendChild(userCard);
  });
}

// Event listener for reload button
reloadBtn.addEventListener("click", fetchUsers);

// Fetch users on page load
fetchUsers();
