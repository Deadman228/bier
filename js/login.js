document.getElementById("loginBtn").addEventListener("click", () => {

  const role = document.getElementById("role").value;

  // сохраняем "авторизацию"
  localStorage.setItem("auth", "true");
  localStorage.setItem("role", role);

  // редирект
  window.location.href = "index.html";

});