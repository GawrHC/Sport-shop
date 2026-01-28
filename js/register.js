

// document.addEventListener("DOMContentLoaded", () => {
//   const form = document.getElementById("register-form");

//   const savedData = JSON.parse(localStorage.getItem("userData") || "{}");
//   if (savedData.email) form.email.value = savedData.email;
//   if (savedData.fullName) form.fullName.value = savedData.fullName;
//   if (savedData.username) form.username.value = savedData.username;
//   if (savedData.phoneNumber) form.phoneNumber.value = savedData.phoneNumber;
//   if (savedData.gender) {
//     const genderInput = form.querySelector(`input[name="gender"][value="${savedData.gender}"]`);
//     if (genderInput) genderInput.checked = true;
//   }

//   form.addEventListener("submit", (e) => {
//     e.preventDefault();

//     const email = form.email.value.trim();
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (!emailRegex.test(email)) {
//       alert("❌ Email không đúng định dạng. Vui lòng kiểm tra lại.");
//       return;
//     }

//     const userData = {
//       fullName: form.fullName.value.trim(),
//       username: form.username.value.trim(),
//       email: email,
//       phoneNumber: form.phoneNumber.value.trim(),
//       gender: form.gender.value,
//     };

//     localStorage.setItem("userData", JSON.stringify(userData));
//     alert("🎉 Đăng ký thành công! Chuyển sang trang đăng nhập...");
//     window.location.href = "dangnhap.html";
//   });
// });

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("register-form");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const fullName = form.fullName.value.trim();
    const username = form.username.value.trim();
    const email = form.email.value.trim();
    const phoneNumber = form.phoneNumber.value.trim();
    const password = form.password.value.trim();
    const confirmPassword = form.confirmPassword.value.trim();
    const gender = form.gender.value;

    if (password !== confirmPassword) {
      alert("Mật khẩu nhập lại không khớp!");
      return;
    }

    const loginData = JSON.parse(localStorage.getItem("loginData"));

    const user = {
      fullName,
      username,
      email,
      phoneNumber,
      password,
      gender
    };

    localStorage.setItem("user", JSON.stringify(user));
    alert("Đăng ký thành công!");
    window.location.href = "dangnhap.html";
  });
});
