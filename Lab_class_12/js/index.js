function buttonClick1() {
  alert("hello button 1");
}

function paraClick() {
  var text = document.getElementById('paraId');
  text.innerHTML = "This is the second text of the paragraph.";
}

function imageClick() {
  var img = document.getElementById('imageId');
  img.src = 'images/modern.jpg'; // Make sure the path is correct
}

var images = ['images/modern.jpg', 'images/1.jpg', 'images/2.webp'];
var index = 0;

function showimage() {
  document.getElementById('slider').src = images[index];
}

function prev() {
  if (index > 0) {
    index--;
    showimage();
  } else {
    alert('This is the first image');
  }
}

function next() {
  if (index < images.length - 1) {
    index++;
    showimage();
  } else {
    alert("This is the last image");
  }
}

showimage(); // Load the first image when page loads
