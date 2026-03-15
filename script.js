let allImageUrls = [
  "assets/img/Alaska.jpg",
  "assets/img/BlueBird.jpg",
  "assets/img/City.jpg",
  "assets/img/Clouds.png",
  "assets/img/Duck.jpg",
  "assets/img/Earth.jpg",
  "assets/img/Leapard.jpg",
  "assets/img/Man_at_sea.jpg",
  "assets/img/Mountain.jpg",
  "assets/img/River.jpg",
  "assets/img/Tree.jpg",
  "assets/img/YellowBird.jpg",
];

let favoriteImageUrls = [];
let = favoriteFlags = [];

let numberOfImages = 0;
let imageAtIndex = 0;
let imgTitle = "";
let currentImgIndex = 0;
let isFavoriteCategory = false;

function init() {
  setEventListeners();
  load(allImageUrls);
  setFavoriteFlags();
}

function setFavoriteFlags(index) {
  for (let index = 0; index < allImageUrls.length; index++) {
    favoriteFlags[index] = false;
  }
}

function load(urls, category = "default") {
  if (category == "favorites") {
    let mainTitle = document.getElementById("main-title");
    mainTitle.innerHTML = "Your favorite photos";
    isFavoriteCategory = true;
  }

  let galleryImages = document.getElementById("gallery-images");
  galleryImages.innerHTML = "";

  for (let index = 0; index < urls.length; index++) {
    if (category == "favorites" && favoriteFlags[index] == false) continue;
    galleryImages.innerHTML += getButtonNode(urls, index);
  }
  numberOfImages = urls.length;
}

function openFileDialog() {
  document.getElementById("file-upload").click();
}

function handleFileUpload(event) {
  const files = event.target.files;
  allImageUrls = [];

  for (let index = 0; index < files.length; index++) {
    let imageUrl = URL.createObjectURL(files[index]);
    allImageUrls.push(imageUrl);
  }
  loadPersonalImages();
}

function loadPersonalImages() {
  let content = document.getElementById("gallery-images");
  content.innerHTML = "";

  for (let index = 0; index < allImageUrls.length; index++) {
    content.innerHTML += getButtonNode(allImageUrls, index);
  }
  numberOfImages = allImageUrls.length;
}

function openImageDialog(button) {
  const img = button.querySelector("img");
  currentImgIndex = Number(img.dataset.index);
  imageAtIndex = img.dataset.index;

  setImageTitle(img.src);

  let content = document.getElementById("dialog-image-section");
  content.innerHTML = getImageNode(img.src);

  changeImageNumberInDialog(currentImgIndex);
  document.getElementById("total-images").innerHTML = numberOfImages;

  const dialogRef = document.getElementById("image-dialog");
  dialogRef.showModal();
}

function setImageTitle(src) {
  imgTitle = src.split("/").pop().split(".")[0];
  const dialogTitle = document.getElementById("dialog-title");
  dialogTitle.innerHTML = imgTitle;
}

function closeImageDialog() {
  const dialogRef = document.getElementById("image-dialog");
  dialogRef.close();
}

function nextImage() {
  if (
    isFavoriteCategory == true &&
    currentImgIndex < favoriteImageUrls.length - 1
  ) {
    currentImgIndex++;
  } else if (currentImgIndex < allImageUrls.length - 1) {
    currentImgIndex++;
  } else {
    currentImgIndex = 0;
  }
  if (
    (favoriteFlags[currentImgIndex] == true &&
      favoriteFlags[currentImgIndex - 1] == false) ||
    (favoriteFlags[currentImgIndex] == false &&
      favoriteFlags[currentImgIndex - 1] == true)
  ) {
    toggleFavoriteIcon();
  }

  let src = setDialogImage();
  changeImageNumberInDialog(currentImgIndex);
  setImageTitle(src);
}

function previousImage() {
  if (currentImgIndex > 0) {
    currentImgIndex--;
  } else if (isFavoriteCategory == true) {
    currentImgIndex = favoriteImageUrls.length - 1;
  } else {
    currentImgIndex = allImageUrls.length - 1;
  }
  if (
    (favoriteFlags[currentImgIndex] == true &&
      favoriteFlags[currentImgIndex + 1] == false) ||
    (favoriteFlags[currentImgIndex] == false &&
      favoriteFlags[currentImgIndex + 1] == true)
  ) {
    toggleFavoriteIcon();
  }

  let src = setDialogImage();
  changeImageNumberInDialog(currentImgIndex);
  setImageTitle(src);
}

function changeImageNumberInDialog(currentIndex) {
  document.getElementById("current-image").innerHTML = Number(currentIndex) + 1;
}

function setDialogImage() {
  const dialogImage = document.getElementById("dialog-image-section");
  let cssClassName = "bigsize-image";
  const src = allImageUrls[currentImgIndex];
  dialogImage.innerHTML = getImageNode(src);

  return src;
}

function addToFavorites() {
  favoriteImageUrls[currentImgIndex] = allImageUrls[currentImgIndex];
  favoriteFlags[currentImgIndex] = true;
  toggleFavoriteIcon();
}

function toggleFavoriteIcon() {
  document.getElementById("btn-fav").classList.toggle("icon--white");
}

function setEventListeners() {
  let dialog = document.getElementById("image-dialog");
  dialog.addEventListener("click", (event) => {
    if (event.target == dialog) {
      dialog.close();
    }
  });

  dialog.addEventListener("keydown", (event) => {
    if (event.key == "Esc") {
      dialog.close();
    } else if (event.key == "ArrowLeft") {
      previousImage();
    } else if (event.key == "ArrowRight") {
      nextImage();
    }
  });
}
