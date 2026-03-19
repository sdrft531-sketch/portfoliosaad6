let leftMenu = [
  {
    image: "./image/food1.png",
    name: "LASAL CHEESE",
    price: "$18.00",
    about:
      " Lorem ipsum dolor sit amet, consectetur adipisicing elit. At   explicado.",
  },
  {
    image: "./image/food2.png",
    name: "JUMPO CRAB SHRIMP",
    price: "$24.00",
    about:
      " Lorem ipsum dolor sit amet, consectetur adipisicing elit. At   explicado.",
  },
  {
    image: "./image/food3.png",
    name: "KOKTAIL JUCIE",
    price: "$12.00",
    about:
      " Lorem ipsum dolor sit amet, consectetur adipisicing elit. At   explicado.",
  },
  {
    image: "./image/food4.png",
    name: "CAPO STEAK ",
    price: "$60.00",
    about:
      " Lorem ipsum dolor sit amet, consectetur adipisicing elit. At   explicado.",
  },
  {
    image: "./image/food5.png",
    name: "ORGAINC FRUIT SALAD ",
    price: "$8.00",
    about:
      " Lorem ipsum dolor sit amet, consectetur adipisicing elit. At   explicado.",
  },
  {
    image: "./image/food6.png",
    name: "CHEESE PIZZA",
    price: "$18.00",
    about:
      " Lorem ipsum dolor sit amet, consectetur adipisicing elit. At   explicado.",
  },
];
let menu1 = document.getElementById("left-menu");
for (i of leftMenu) {
  menu1.innerHTML += `  
            <div class="menu-item">
              <div class="img">
                <img
                  src="${i.image}"
                  alt=" image"
                  width="100px"
                  height="100px"
                />
              </div>

              <div class="content">
                <h4>${i.name} <span class="primery">${i.price}</span></h4>
                <p>
                 ${i.about} <br>
                </p>
              </div>
            </div>`;
}
let rightMenu = [
  {
    image: "./image/food7.jpeg",
    name: "KOFTA MEAT",
    price: "$40.00",
    about:
      " Lorem ipsum dolor sit amet, consectetur adipisicing elit. At   explicado.",
  },
  {
    image: "./image/food8.jpeg",
    name: "SPANISH PIES",
    price: "$14.00",
    about:
      " Lorem ipsum dolor sit amet, consectetur adipisicing elit. At   explicado.",
  },
  {
    image: "./image/food9.jpeg",
    name: "CHEESE TOST",
    price: "$6.00",
    about:
      " Lorem ipsum dolor sit amet, consectetur adipisicing elit. At   explicado.",
  },
  {
    image: "./image/food10.jpeg",
    name: "FRUIT SALAD",
    price: "$14.00",
    about:
      " Lorem ipsum dolor sit amet, consectetur adipisicing elit. At   explicado.",
  },
  {
    image: "./image/food11.jpeg",
    name: "CHICKEN SHAWARMA ",
    price: "$20.00",
    about:
      " Lorem ipsum dolor sit amet, consectetur adipisicing elit. At   explicado.",
  },
  {
    image: "./image/food12.jpeg",
    name: "MEGA CHEESE PIZZA",
    price: "$30.00",
    about:
      " Lorem ipsum dolor sit amet, consectetur adipisicing elit. At   explicado.",
  },
];
let menu2 = document.getElementById("right-menu");
for (i of rightMenu) {
  menu2.innerHTML += `
            <div class="menu-item">
              <div class="img">
                <img
                  src="${i.image}"
                  alt=" image"
                  width="100px"
                  height="100px"
                />
              </div>

              <div class="content">
                <h4>${i.name} <span class="primery">${i.price}</span></h4>
                <p>
                 ${i.about} 
                </p>
              </div>
            </div>`;
}
function formValidation() {
  let name = document.getElementById("name");
  let emial = document.getElementById("email");
  let subject = document.getElementById("Subject");
  let massage = document.getElementById("feadback");
  let small1 = document.getElementById("nameError");
  let small2 = document.getElementById("emailError");
  let small3 = document.getElementById("subjectError");
  let small4 = document.getElementById("messageError");
  if (name.value === "") {
    small1.innerHTML = " <small>Name must be 3-15 characters.</small>";
    small1.style.display = "block";
    small1.style.color = "red";
    small1.style.fontWeight = "bold";
  }
  if (emial.value === "") {
    small2.innerHTML = " <small>Please enter your email</small>";
    small2.style.display = "block";
    small2.style.color = "red";
    small2.style.fontWeight = "bold";
  }
  if (emial.value.indexOf("@") || emial.value.indexOf(".")) {
    small2.innerHTML = " <small>You must add @ & .</small>";
    small2.style.display = "block";
    small2.style.color = "red";
    small2.style.fontWeight = "bold";
  }
  if (subject.value === "") {
    small3.innerHTML = " <small>Enter your subject</small>";
    small3.style.display = "block";
    small3.style.color = "red";
    small3.style.fontWeight = "bold";
  }
  if (massage.value === "") {
    small4.innerHTML = " <small>Enter your feadback</small>";
    small4.style.display = "block";
    small4.style.color = "red";
    small4.style.fontWeight = "bold";
  }
}
const offers = document.querySelector(".offers-items");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
let index = 0;
function slide(to) {
  const total = offers.children.length;
  index = (index + to + total) % total;
  offers.style.transform = `translateX(-${index * 100}%)`;
}
next.onclick = () => slide(1);
prev.onclick = () => slide(-1);
setInterval(() => slide(1), 5000);

var BtnClose = document.getElementById("close");
var nextBtn = document.getElementById("next");
var prevBtn = document.getElementById("prev");
var BoxContainer = document.getElementById("boxContainer");
var boxItem = document.getElementById("boxItem");
var images = document.querySelectorAll(".img-gallery img");
var imagesArr = [];
for (var i = 0; i < images.length; i++) {
  imagesArr.push(images[i]);
}
var currentIndex = 0;
function showImage(index) {
  boxItem.style.backgroundImage = "url(" + imagesArr[index].src + ")";
}

for (var j = 0; j < imagesArr.length; j++) {
  (function (j) {
    imagesArr[j].addEventListener("click", function () {
      BoxContainer.style.display = "flex";
      currentIndex = j;
      showImage(currentIndex);
    });
  })(j);
}

BtnClose.addEventListener("click", function () {
  BoxContainer.style.display = "none";
});

nextBtn.addEventListener("click", function () {
  currentIndex++;
  if (currentIndex === imagesArr.length) {
    currentIndex = 0;
  }
  showImage(currentIndex);
});

prevBtn.addEventListener("click", function () {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = imagesArr.length - 1;
  }
  showImage(currentIndex);
});

BoxContainer.addEventListener("click", function (event) {
  if (event.target === BoxContainer) {
    BoxContainer.style.display = "none";
  }
});
