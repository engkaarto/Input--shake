function validateInput() {
  let inputFeild = document.getElementById("inputFeild");
  let inputValue = inputFeild.value.trim();
  const errorMessage = document.getElementById("errorMessage");

  if (inputValue === "") {
    inputFeild.classList.add("shake");
    errorMessage.style.visibility = "visible";

    setTimeout(function () {
      inputFeild.classList.remove("shake");
      errorMessage.style.visibility = "hidden";
    }, 500);
  } else {
    alert("Valid Inputs");
  }
}
