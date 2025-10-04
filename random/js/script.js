document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault(); // chặn submit mặc định

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var phone = document.getElementById("phone").value.trim();
    var course = document.getElementById("course").value;


    if (name.length > 20) {
        alert(" Họ tên không được quá 20 ký tự");
        return;
    }

    if (email.length > 20) {
        alert(" Email không được quá 20 ký tự");
        return;
    }

    let phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone)) {
        alert(" Số điện thoại phải đúng 10 chữ số");
        return;
    }

    console.log(" Đăng ký thành công!");
    console.log("Họ tên:", name);
    console.log("Email:", email);
    console.log("Số điện thoại:", phone);
    console.log("Khóa học:", course);

    alert("Đăng ký thành công! Xem thông tin trong console.");
});
