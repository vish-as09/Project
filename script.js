const themeIcon = document.getElementById("themeIcon");

themeIcon.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        themeIcon.src = "icons8-sun-100.png";
    }else{
        themeIcon.src = "icons8-night-94.png";
    }
});
document.addEventListener("DOMContentLoaded", () => {
  loadUser();
  loadFoods();
});

async function loadUser() {
  const userId = localStorage.getItem("userId");

  if (!userId) {
    document.getElementById("username").innerText = "Guest";
    return;
  }

  try {
    const res = await fetch(`http://localhost:5000/api/users/${userId}`);
    const user = await res.json();

    document.getElementById("username").innerText = user.name;
    if (document.getElementById("userEmail")) {
      document.getElementById("userEmail").innerText = user.email;
    }

  } catch (error) {
    document.getElementById("username").innerText = "Error";
  }
}
function logout() {
  // remove user session
  localStorage.removeItem("userId");

  // optional: remove theme or other data
  localStorage.removeItem("theme");

  // redirect to login page
  window.location.href = "login.html";
}
