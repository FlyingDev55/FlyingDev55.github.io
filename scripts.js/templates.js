function getButtonNode(urls, index) {
  return `<button class="btn-image" onClick="openImageDialog(this)">
            <img class="gallery-images__image" src="${urls[index]}" data-index="${index}">
          </button>`;
}

function getImageNode(url, index) {
  return `<img class="bigsize-image" src="${url}" data-index="${index}">`;
}

function getImageNode(url) {
  return `<img class="bigsize-image" src="${url}">`;
}
