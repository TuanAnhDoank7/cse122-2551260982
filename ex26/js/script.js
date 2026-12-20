const form = document.getElementById("frmClb");
const resultBox = document.getElementById("ketQua");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameInput = document.getElementById("hoTen");
    const idInput = document.getElementById("maSv");
    const emailInput = document.getElementById("email");
    nameInput.value = nameInput.value.trim();
    idInput.value = idInput.value.trim();
    emailInput.value = emailInput.value.trim();

    if (!form.checkValidity()) {
        resultBox.classList.add("d-none");
        resultBox.textContent = "";
        form.reportValidity();
        return;
    }

    const lop = document.getElementById("lop").value;
    const skillInput = form.querySelector('input[name="kn"]:checked');
    const skill = skillInput ? skillInput.value : "";

    resultBox.textContent = `Đăng ký thành công: ${nameInput.value} (${idInput.value} - ${lop}) | Kỹ năng: ${skill}`;
    resultBox.classList.remove("d-none");
});

form.addEventListener("reset", () => {
    resultBox.classList.add("d-none");
    resultBox.textContent = "";
});
