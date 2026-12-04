document.addEventListener("DOMContentLoaded", function () {
  const modal = document.getElementById("registerModal");
  const closeBtn = document.getElementById("closeRegister");
  const form = document.getElementById("registerForm");

  if (!modal || !closeBtn || !form) return;

  ["registerBtn", "registerNowBtn"].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        modal.classList.remove("hidden");
      });
    }
  });

  closeBtn.addEventListener("click", () => {
    modal.classList.add("hidden");
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") modal.classList.add("hidden");
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password.length < 8) {
      alert("Password must be at least 8 characters!");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    alert("Registration Successful!");
    form.reset();
    modal.classList.add("hidden");
  });
});
document.addEventListener("DOMContentLoaded", function () {
  const modal = document.getElementById("startedModal");
  const openBtn = document.getElementById("getStartedBtn");
  const closeBtn = document.getElementById("closeStarted");
  const form = document.getElementById("startedForm");

  if (!modal || !openBtn || !closeBtn || !form) return;

  openBtn.addEventListener("click", function () {
    modal.classList.remove("hidden");
  });

  closeBtn.addEventListener("click", function () {
    modal.classList.add("hidden");
  });

  modal.addEventListener("click", function (e) {
    if (e.target === modal) {
      modal.classList.add("hidden");
    }
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Your project request has been submitted!");
    form.reset();
    modal.classList.add("hidden");
  });
});
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  const successMessage = document.getElementById("successMessage");

  if (!form || !successMessage) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    successMessage.classList.remove("hidden");
    form.reset();
  });
});
document.addEventListener("DOMContentLoaded", function () {
  const themeBtn = document.getElementById("themeToggle");
  if (!themeBtn) return;

  const icon = themeBtn.querySelector("ion-icon");

  if (localStorage.getItem("theme") === "dark") {
    document.documentElement.classList.add("dark");
    if (icon) icon.setAttribute("name", "sunny-outline");
  }

  themeBtn.addEventListener("click", function () {
    document.documentElement.classList.toggle("dark");

    const isDark = document.documentElement.classList.contains("dark");

    localStorage.setItem("theme", isDark ? "dark" : "light");

    if (icon) {
      icon.setAttribute("name", isDark ? "sunny-outline" : "moon-outline");
    }
  });
});
