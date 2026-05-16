const shareBtn = document.getElementById("visibale");
const shareBox = document.getElementById("visiablef");
const rightBox = document.querySelector(".right");

shareBtn.addEventListener("click", () => {

    // show / hide share box
    shareBox.classList.toggle("active");

    // MOBILE
    if (window.innerWidth <= 768) {
        rightBox.classList.toggle("active-mobile");
    } else {
        rightBox.classList.toggle("active-color");
    }
});