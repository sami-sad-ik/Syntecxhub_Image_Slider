const images = ["1.jpg", "2.jpg", "3.jpg", "4.jpg"];
let currentIndex = 0;
const imageDiv = document.querySelector(".img-div");

const showImage = () => {
  imageDiv.innerHTML = "";
  const img = document.createElement("img");
  img.classList.add("image");
  img.src = `/assets/${images[currentIndex]}`;
  imageDiv.appendChild(img);
};
const next = () => {
  currentIndex = (currentIndex + 1) % images.length;
  showImage();
};
const prev = () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage();
};

showImage();
