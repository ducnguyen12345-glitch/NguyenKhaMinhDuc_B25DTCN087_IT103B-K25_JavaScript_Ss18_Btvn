const form = document.getElementById("contact-form");

const inputName = document.getElementById("contact-name");
const inputPhone = document.getElementById("contact-phone");
const inputEmail = document.getElementById("contact-email");

const list = document.getElementById("contact-tbody");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = inputName.value.trim();
    const phone = inputPhone.value.trim();
    const email = inputEmail.value.trim();

    if (!validateContact(name, phone, email)) {
        return;
    }

    let tr = document.createElement("tr");
    const id = 5;
    id++;
    tr.innerHTML = `
    <tr>
        <td>${id}</td>
        <td>${name}</td>
        <td>${phone}</td>
        <td>${email}</td>
        <td>
            <div class="action-buttons">
                    <button class="btn-edit">Sửa</button>
                    <button class="btn-delete">Xóa</button>
            </div>
        </td>
    </tr>
        
        `;

    list.appendChild(tr);
    alert("Thêm thành công!")

});

function validateContact(name, phone, email, address) {

  if (!name || name.trim() === '') {
    alert('Họ tên không được để trống!');
    return false;
  }
  
  if (name.trim().length < 2) {
    alert('Họ tên phải có ít nhất 2 ký tự!');
    return false;
  }
  
 
  const nameRegex = /^[a-zA-ZÀ-ỹ\s]+$/;
  if (!nameRegex.test(name.trim())) {
    alert('Họ tên không được chứa số hoặc ký tự đặc biệt!');
    return false;
  }
  
  
  if (!phone || phone.trim() === '') {
    alert('Số điện thoại không được để trống!');
    return false;
  }
  
  
  const phoneRegex = /^(0|\+84)[0-9]{9,10}$/;
    if (!phoneRegex.test(phone.trim())) {
        alert('Số điện thoại không hợp lệ! Vui lòng nhập số điện thoại 10 chữ số (bắt đầu bằng 0) hoặc định dạng quốc tế (+84...)');
        return false;
    }
  
 
    if (!email || email.trim() === '') {
        alert('Email không được để trống!');
        return false;
    }
  
  
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
        alert('Email không hợp lệ!');
        return false;
    }
  
 
    if (isAdding && contacts.some(c => c.email.toLowerCase() === email.trim().toLowerCase())) {
    alert('Email đã tồn tại trong danh bạ!');
    return false;
    }


    if (address && address.trim() !== '' && address.trim().length < 5) {
        alert('Địa chỉ phải có ít nhất 5 ký tự!');
        return false;
    }

    return true;
}