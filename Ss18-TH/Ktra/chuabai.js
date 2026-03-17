let nameElement = document.getElementById("contact-name");
let phoneElement = document.getElementById("contact-phone");
let emailElement = document.getElementById("contact-email");

let buttonElement = document.getElementsByClassName("btn-add") [0];

buttonElement.addEventListener("click", (e) => {
e.preventDefault();
    if (nameElement.value == "") {
        lert("Tên không được để trống");
    } else if (nameElement.value.length < 2) {
        alert("Tên nhó hơn 2 ký tự");
    }

    if (phoneElement.value == "") {
        alert("SĐT không được để trống");
    }
    if (phoneElement.value[0] !== "0") {
        alert("Ký tự đầu tiên phải bắt đầu bằng 0");
    } else if (phoneElement.value.trim() .length !== 10) {
        alert("Số điện thoại phải có 10 chữ số");
    }
    if (emailElement.value == "") {
        alert("Email Không được trống");
    } else if (!emailElement.value.includes("@gmail.com")) {
        alert("Email không đúng định dạng");
    }
});