const card = document.getElementById("card");
const openLogin = document.getElementById("openLogin");

const form = document.getElementById("loginForm");

const email = document.getElementById("email");
const senha = document.getElementById("senha");

const emailError = document.getElementById("emailError");
const senhaError = document.getElementById("senhaError");

const remember = document.getElementById("remember");

const showPass = document.getElementById("showPass");

const loginBtn = document.getElementById("loginBtn");
const btnText = document.getElementById("btnText");
const loader = document.getElementById("loader");

/* ========================= */
/* ABRIR E FECHAR */
/* ========================= */

openLogin.addEventListener("click", (e) => {
  e.stopPropagation();
  card.classList.toggle("open");
});

document.addEventListener("click", (e) => {
  if (!card.contains(e.target)) {
    card.classList.remove("open");
  }
});

/* ========================= */
/* MOSTRAR SENHA */
/* ========================= */

showPass.addEventListener("click", () => {
  const icon = showPass.querySelector("i");

  if (senha.type === "password") {
    senha.type = "text";
    icon.classList.remove("fa-eye");
    icon.classList.add("fa-eye-slash");
  } else {
    senha.type = "password";
    icon.classList.remove("fa-eye-slash");
    icon.classList.add("fa-eye");
  }
});

/* ========================= */
/* LOCAL STORAGE */
/* ========================= */

const savedEmail = localStorage.getItem("loginEmail");

if (savedEmail) {
  email.value = savedEmail;
  remember.checked = true;
  card.classList.add("open");
}

/* ========================= */
/* VALIDAÇÃO */
/* ========================= */

form.addEventListener("submit", (e) => {
  e.preventDefault();

  emailError.textContent = "";
  senhaError.textContent = "";

  let valid = true;

  const emailValue = email.value.trim();
  const senhaValue = senha.value.trim();

  const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(emailValue)) {
    emailError.textContent =
      "Digite um e-mail válido.";
    valid = false;
  }

  if (senhaValue.length < 6) {
    senhaError.textContent =
      "A senha deve ter pelo menos 6 caracteres.";
    valid = false;
  }

  if (!valid) return;

  /* SALVAR LOGIN */

  if (remember.checked) {
    localStorage.setItem(
      "loginEmail",
      emailValue
    );
  } else {
    localStorage.removeItem(
      "loginEmail"
    );
  }

  /* LOADING */

  btnText.style.display = "none";
  loader.style.display = "inline-block";
  loginBtn.disabled = true;

  setTimeout(() => {
    loader.style.display = "none";
    btnText.style.display = "inline";

    loginBtn.disabled = false;

    alert(
      "Login realizado com sucesso! 🚀"
    );
  }, 1800);
});

/* ========================= */
/* ENTER */
/* ========================= */

document.addEventListener("keydown", (e) => {
  if (
    e.key === "Enter" &&
    card.classList.contains("open")
  ) {
    form.requestSubmit();
  }
});