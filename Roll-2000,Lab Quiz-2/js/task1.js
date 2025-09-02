function genRand() {
      var min = parseInt(document.getElementById("min").value);
      var max = parseInt(document.getElementById("max").value);
      if (isNaN(min) || isNaN(max) || min >= max) {
        alert("Please enter valid range values.");
        return;
      }
      const rand = Math.floor(Math.random() * (max - min + 1)) + min;
      document.getElementById("result").innerText = `Generated Number: ${rand}`;
    }

function reset() {
    document.getElementById("result").innerText = "Click the button to generate";
    document.getElementById("min").value = "";
    document.getElementById("max").value = "";
}