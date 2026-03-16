const contact_btn = document.querySelector(".contact_btn .btn")
const popup = document.querySelector(".popup")
const cancle = document.querySelector(".popup .Cancle")
const submit = document.querySelector(".popup .Submit")

contact_btn.addEventListener("click", () => {
    popup.style.display = "flex"
})

cancle.addEventListener("click", () => {
    popup.style.display = "none"
})

submit.addEventListener("click", () => {
    popup.style.display = "none"
})