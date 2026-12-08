import "./style.css";
const app = document.querySelector("#app");
const current = () => JSON.parse(localStorage.getItem("qa-user") || "null");
const nav = () =>
  `<header><a class="brand" href="#home">QA Practice Portal</a><nav><a href="#home">Home</a><a href="#register">Register</a><a href="#contact">Contact</a>${current() ? '<a href="#dashboard">Dashboard</a><button id="logout" class="link-btn">Logout</button>' : '<a href="#login">Login</a>'}</nav></header>`;
const shell = (html) =>
  (app.innerHTML =
    nav() +
    `<main>${html}</main><footer>Demo application for QA automation practice</footer>`);
function render() {
  const route = (location.hash.slice(1) || "home").replace(/^\/+/, "");
  if (route === "home")
    shell(
      `<section class="hero"><h1>Welcome to QA Practice Portal</h1><p>Sample application for UI automation practice.</p><a class="button" href="#login">Get started</a></section><section class="cards"><article><h2>Login</h2><p>Test valid and invalid sign-in.</p></article><article><h2>Registration</h2><p>Test form validation.</p></article><article><h2>Contact</h2><p>Test form submission.</p></article></section>`,
    );
  else if (route === "login")
    shell(
      `<section class="panel"><h1>Login</h1><form id="login-form"><label>Email<input name="email" type="email" required></label><label>Password<input name="password" type="password" minlength="6" required></label><button>Sign in</button><p id="message" role="alert"></p><p class="hint">Demo: demo@example.com / Password123</p></form></section>`,
    );
  else if (route === "register")
    shell(
      `<section class="panel"><h1>Create account</h1><form id="register-form"><label>Full name<input name="name" minlength="2" required></label><label>Email<input name="email" type="email" required></label><label>Password<input name="password" type="password" minlength="8" required></label><label>Confirm password<input name="confirmPassword" type="password" minlength="8" required></label><button>Register</button><p id="message" role="alert"></p></form></section>`,
    );
  else if (route === "dashboard") {
    if (!current()) {
      location.hash = "#/login";
      return;
    }
    shell(
      `<section class="panel"><h1>Dashboard</h1><p data-testid="welcome">Welcome, ${current().name}!</p><p>You are signed in.</p><a href="#contact">Contact form</a></section>`,
    );
  } else if (route === "contact")
    shell(
      `<section class="panel"><h1>Contact us</h1><form id="contact-form"><label>Name<input name="name" required></label><label>Email<input name="email" type="email" required></label><label>Subject<input name="subject" required></label><label>Message<textarea name="message" minlength="10" required></textarea></label><button>Send message</button><p id="message" role="status"></p></form></section>`,
    );
  else
    shell(
      `<section class="panel"><h1>Page not found</h1><a href="#home">Home</a></section>`,
    );
  bind();
}
function bind() {
  document.querySelector("#login-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(e.target);
    if (
      d.get("email") === "demo@example.com" &&
      d.get("password") === "Password123"
    ) {
      localStorage.setItem(
        "qa-user",
        JSON.stringify({ name: "Demo User", email: d.get("email") }),
      );
      location.hash = "#/dashboard";
    } else
      document.querySelector("#message").textContent =
        "Invalid email or password";
  });
  document.querySelector("#register-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(e.target),
      m = document.querySelector("#message");
    if (d.get("password") !== d.get("confirmPassword"))
      m.textContent = "Passwords do not match";
    else if (d.get("email") === "demo@example.com")
      m.textContent = "Email is already registered";
    else m.textContent = "Registration successful";
  });
  document.querySelector("#contact-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    document.querySelector("#message").textContent =
      "Your message has been submitted successfully";
    e.target.reset();
  });
  document.querySelector("#logout")?.addEventListener("click", () => {
    localStorage.removeItem("qa-user");
    location.hash = "#/home";
    render();
  });
}
window.addEventListener("hashchange", render);
render();
