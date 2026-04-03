const role = localStorage.getItem("role");
const isAuth = localStorage.getItem("auth");

// если НЕ залогинен → на логин
if (!isAuth || !role) {
  window.location.href = "login.html";
}

// logout
function logout() {
  localStorage.clear();
  window.location.href = "index.html";
}