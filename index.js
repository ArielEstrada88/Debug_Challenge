// make sure these match the HTML element names for the ID then class.
let input = document.querySelector(".name");
let output = document.querySelector(".output");

// This code should be working
input.addEventListener("input", function () {
  const name = input.value;
  output.textContent = name;
});
// removed unecessary comments that prevented the code from running

// missing function?

// you should see 5 in the output of your console
console.log((2, 3));
// removed the "simpleMath" within the console.log