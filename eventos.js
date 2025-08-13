
const miDiv = document.getElementById("miDiv");

miDiv.addEventListener("click", (e) => {
    e.stopPropagation();
  alert("Hola! Soy el div");

});