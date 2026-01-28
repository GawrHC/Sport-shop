document.addEventListener("DOMContentLoaded", function () {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    alert("Bạn chưa có tài khoản!");
    window.location.href = "dang ki.html";
    return;
  }

  document.getElementById("fullName").innerText = user.fullName;
  document.getElementById("username").innerText = user.username;
  document.getElementById("email").innerText = user.email;
  document.getElementById("phoneNumber").innerText = user.phoneNumber;

  let genderText = "";
  switch (user.gender) {
    case "male":
      genderText = "Nam";
      break;
    case "female":
      genderText = "Nữ";
      break;
    case "other":
      genderText = "Khác";
      break;
    default:
      genderText = "Chưa xác định";
  }

  document.getElementById("gender").innerText = genderText;

  document.getElementById("logoutBtn").addEventListener("click", function () {
    localStorage.removeItem("user");
    alert("Bạn đã đăng xuất!");
    window.location.href = "dangnhap.html";
  });
});