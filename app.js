// Task 1
function checkCharacter() {
  let char = document.getElementById("input1").value;

  if (char >= "0" && char <= "9") {
    alert("The input is a Number.");
  } 
  else if (char >= "A" && char <= "Z") {
    alert("The input is an Uppercase Letter.");
  } 
  else if (char >= "a" && char <= "z") {
    alert("The input is a Lowercase Letter.");
  } 
  else {
    alert("Special Character.");
  }
}


// Task 2
function greetUser() {
  let firstName = document.getElementById("input2").value;
  let lastName = document.getElementById("input3").value;

  let fullName = firstName + " " + lastName;

  alert("Hello " + fullName + "! Welcome to our website.");
}


// Task 3
function findLength() {
  let favoritePhone = document.getElementById("input4").value;

  let inputLength = favoritePhone.length;

  document.getElementById("result4").innerHTML = '<p style="color: green;">Length of input is: ' + inputLength + '</p>';
}


// Task 4
function findIndexOfN() {
  let word = document.getElementById("input5").value;

  let indexOfN = word.indexOf("n");

  alert("Index of letter 'n' is: " + indexOfN);
}