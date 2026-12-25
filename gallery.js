function upDate(previewPic) {
  document.getElementById("caption").textContent = previewPic.alt;
  document.getElementById("image").style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo() {
  document.getElementById("caption").textContent = "Hover over or focus on an image below.";
  document.getElementById("image").style.backgroundImage = "url('')";
}

function addTabIndex() {
  console.log("Page loaded: adding tabindex");
  const images = document.querySelectorAll(".preview");
  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
  }
}