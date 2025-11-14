const form = document.getElementById("registerForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(e){
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  // Kiểm tra email hợp lệ
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!emailRegex.test(email)){
    showMessage("Email không hợp lệ!", "error");
    return;
  }

  // Kiểm tra mật khẩu trùng khớp
  if(password !== confirmPassword){
    showMessage("Mật khẩu không khớp!", "error");
    return;
  }

  // Nếu hợp lệ
  showMessage("Đăng ký thành công!", "success");

  // Reset form sau 1 giây (tùy chọn)
  setTimeout(() => form.reset(), 1000);
});

function showMessage(msg, type){
  message.textContent = msg;
  message.className = "message " + type;
}
