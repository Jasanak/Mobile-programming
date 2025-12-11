function toggleMenu() {
  var navbar = document.getElementById("myNavbar");
  navbar.classList.toggle("active");
}

var animating = false;
var imageToggle = false;

document.getElementById("animateBtn").addEventListener("click", function () {
  if (animating) return;

  animating = true;
  var btn = document.getElementById("animateBtn");
  btn.disabled = true;

  var photo = document.getElementById("photo");
  var images = [
    "ss1.png",
    "ss2.png",
  ];

  photo.style.position = "relative";
  photo.style.left = "0px";

  photo.style.left = "200px";
  photo.style.width = "400px";
  photo.style.height = "400px";

  setTimeout(function () {
    if (imageToggle) {
      photo.src = images[0];
    } else {
      photo.src = images[1];
    }
    imageToggle = !imageToggle;
  }, 1500);

  setTimeout(function () {
    photo.style.opacity = "0.3";
    photo.style.width = "150px";
    photo.style.height = "150px";
  }, 3000);

  setTimeout(function () {
    photo.style.left = "0px";
    photo.style.width = "250px";
    photo.style.height = "250px";
    photo.style.opacity = "1";
  }, 4500);

  setTimeout(function () {
    animating = false;
    btn.disabled = false;
  }, 6000);
});
