const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const result = document.getElementById("result");
const btn = document.getElementById("submitbtn");

btn.addEventListener("click", login);

async function login() {
  const email = emailInput.value;
  const password = passwordInput.value;

  if (email === "" || password === "") {
    result.textContent = "Remplis tous les champs";
    result.style.color = "red";
    return;
  }

  try {
    const response = await fetch("http://localhost:3000/Ewallet/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (data.success) {
      result.textContent = data.message;
      result.style.color = "green";

      sessionStorage.setItem(
        "currentUser",
        JSON.stringify(data.user)
      );

      window.location.href = "dashboard.html";
    } else {
      result.textContent = data.message;
      result.style.color = "red";
    }

  } catch (error) {
    console.log(error);
  }
}
