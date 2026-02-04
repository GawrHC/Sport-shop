document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    localStorage.setItem("loginData", JSON.stringify({ email, password }));

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("Chưa có tài khoản nào được đăng ký!");
      return;
    }

    if (email === user.email && password === user.password) {
      alert("Đăng nhập thành công! Xin chào " + user.fullName);
      window.location.href = "index.html";
    } else {
      alert("Email hoặc mật khẩu không đúng!");
    }
  });
});