// Array of image paths
const images = [
  "images/img1.jpg",
  "images/img2.jpg",
  "images/img3.jpg",
  "images/img4.jpg",
  "images/img5.jpg"
];

let currentIndex = 0;
const sliderImage = document.getElementById("slider-image");

// Show image based on current index
function showImage(index) {
  sliderImage.src = images[index];
}

// Show next image
function nextSlide() {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
}

// Show previous image
function prevSlide() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(currentIndex);
}

// Auto slide every 3 seconds
setInterval(() => {
  nextSlide();
}, 3000);

// Initial image
showImage(currentIndex);
