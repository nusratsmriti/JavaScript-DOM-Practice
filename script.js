
// 1. Change Text on Button Click

const btnElement = document.getElementById("btn"); 

btnElement.addEventListener("click",  ()=> {
  document.getElementById("text").innerText = "Hello, JavaScript DOM!";
});


// 2. Toggle Background Color

const toggleBtn = document.getElementById("toggle");
const body =  document.body;
let toggle = 0;
toggleBtn.addEventListener("click", () => {
  if (toggle === 0) {
    body.classList.add("lightblue-bg");
    toggle = 1;
  }
  else {
    body.classList.remove("lightblue-bg");
    toggle = 0;
    
  }
});



// 3. Count Button Clicks
let count = 0;
const countBtn = document.getElementById("countBtn");
const countElement = document.getElementById("count");
countBtn.addEventListener("click", () => {
  count = count + 1;
  countElement.innerText = count;
})



// 4. Live Input Preview
const previewInputElement = document.getElementById("previewInput");
  previewInputElement.addEventListener("input",  function() {
    document.getElementById("preview").textContent = this.value;

  });



// 5. Image Changer
const images = [
  "images/image-1.jpg",
  "images/image-2.jpg",
  "images/image-3.jpg",
  "images/image-4.jpg"
];
  
let index = 0;
const nextBtn = document.getElementById("next")
  nextBtn.addEventListener("click", () => {
    index = (index + 1) % images.length;
    const image = document.querySelector("#image");
   image.setAttribute("src", images[index]);
});

const prevBtn = document.getElementById("prev");
prevBtn.addEventListener("click", () => {
  index = (index - 1 + images.length) % images.length;
  const image = document.querySelector("#image");
  image.setAttribute("src", images[index]);
});



// 6. Hide and Show Element
const hideORShowBtn = document.getElementById("hideORShowBtn");
const para = document.getElementById("para");
hideORShowBtn.addEventListener("click", function () {
  if (para.style.display === "none") {
    para.style.display = "block";
    this.innerText = "Hide";
  } else {
    para.style.display = "none";
    this.innerText = "Show";
  }
});



// 7. Form Validation
const formElement = document.getElementById("myForm");
const msg = document.getElementById("msg");

formElement.addEventListener("submit", function (e) {
  e.preventDefault();
  const emailInput = document.getElementById("email");
  const email = emailInput.value;

  if (email === "") {
    msg.innerText = "Please enter your email!";
  } else {
    msg.innerText = "";
    alert("Form submitted!");
    emailInput.value = "";
  }
});




// 8. Dynamic List
const addListBtn = document.getElementById("addListBtn");

addListBtn.addEventListener("click", () => {
  const listInput = document.getElementById("listInput");

  if (listInput.value.trim() !== "") {
    const li = document.createElement("li");
    li.innerText = listInput.value;
    document.getElementById("listContainer").appendChild(li);
    listInput.value = "";
  }
});

// 9. Mouseover Effect

const box = document.getElementById("box");
box.addEventListener("mouseover", function () {
  box.style.backgroundColor = "lightgreen";
});

box.addEventListener("mouseout", function () {
  box.style.backgroundColor = "gray";
});


// 10. Delete Element
const allItems = document.querySelectorAll(".del")
  allItems.forEach((btn) => {
  btn.addEventListener("click", function () {
    this.parentElement.remove();
  });
});