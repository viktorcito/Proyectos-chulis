const formOpenBtn = document.querySelector("#form-open"),
  home = document.querySelector(".home"),
  formContainer = document.querySelector(".form_container"),
  formCloseBtn = document.querySelector(".form_close"),
  signupBtn = document.querySelector("#signup"),
  loginBtn = document.querySelector("#login"),
  pwShowHide = document.querySelectorAll(".pw_hide"),
  loginForm = document.querySelector(".login_form form"),
  signupForm = document.querySelector(".signup_form form");

formOpenBtn.addEventListener("click", () => home.classList.add("show"));
formCloseBtn.addEventListener("click", () => home.classList.remove("show"));

pwShowHide.forEach((icon) => {
  icon.addEventListener("click", () => togglePasswordVisibility(icon));
});

signupBtn.addEventListener("click", (e) => {
  e.preventDefault();
  formContainer.classList.add("active");
});

loginBtn.addEventListener("click", (e) => {
  e.preventDefault();
  formContainer.classList.remove("active");
});

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = loginForm.querySelector("input[type='email']").value;
  const password = loginForm.querySelector("input[type='password']").value;
  loginUser(email, password);
});

//Este fue el primer intento de validar campos submit pero lo dejo escrito por si aca ,porque ahora todo fuciona aunque el que esta furulando es el de abajo
signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = signupForm.querySelector("input[type='email']").value;
  const passwordInputs = signupForm.querySelectorAll("input[type='password']");
  const password = passwordInputs[0].value;
  const confirmPassword = passwordInputs[1].value;

  if (password === confirmPassword) {
    registerUser(email, password);
  } else {
    alert("Las contraseñas no coinciden.");
  }
});

function togglePasswordVisibility(icon) {
  let getPwInput = icon.parentElement.querySelector("input");
  if (getPwInput.type === "password") {
    getPwInput.type = "text";
    icon.classList.replace("uil-eye-slash", "uil-eye");
  } else {
    getPwInput.type = "password";
    icon.classList.replace("uil-eye", "uil-eye-slash");
  }
}

function loginUser(email, password) {
  const savedUser = JSON.parse(localStorage.getItem("user"));

  if (savedUser && savedUser.email === email && savedUser.password === password) {
    home.classList.remove("show");
    alert("Inicio de sesión exitoso. ¡Bienvenido!");
  } else {
    alert("Login o contraseña incorrectos.");
  }
}

function registerUser(email, password) {
  const user = {
    email: email,
    password: password
  };

  localStorage.setItem("user", JSON.stringify(user));
  home.classList.remove("show");
  alert("Registro exitoso. ¡Bienvenido!");
}



function validarCampos() {
  const form = document.forms.miForm;

  if (form.campo1.value === "") {
    alert("El primer campo está vacío");
  } else if (form.campo2.value.length === 0) {
    alert("El segundo campo está vacío");
  } else if (form.campo2.value === form.campo1.value) {
    alert("La contraseña sí coincide.");
    form.submit();
  } else {
    alert("La contraseña no coincide.");
    form.campo2.value = "";
    form.campo2.focus();
  }
}

function validarCamposSubmit(e) {
    const form = document.forms.miForm;
  
    if (form.campo1.value === "") {
      alert("El primer campo está vacío");
      e.preventDefault();
    } else if (form.campo2.value.length === 0) {
      alert("El segundo campo está vacío");
      e.preventDefault();
    } else if (form.campo2.value === form.campo1.value) {
      alert("La contraseña sí coincide.");
      form.submit();
    } else {
      alert("La contraseña no coincide.");
      form.campo2.value = "";
      form.campo2.focus();
      e.preventDefault();
    }
  }
  
  // Agrega un event listener para llamar a la función validarCamposSubmit cuando se envíe el formulario
  document.forms.miForm.addEventListener("submit", validarCamposSubmit);
  
  document.miForm.direccion.addEventListener('input', cambiarMensaje);

  function cambiarMensaje(evento){
    if (evento.target.validity.tooShort) {
      evento.target.setCustomValidity("Dirección demasiado corta. No has escrito la dirección de envío completa");
    }
    else
      evento.target.setCustomValidity("");

  }



