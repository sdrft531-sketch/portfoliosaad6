const cards = document.querySelectorAll(".skill-card");
let currentIndex = 0;

const showCard = (newIndex, direction) => {
  const currentCard = cards[currentIndex];
  const nextCard = cards[newIndex];

  currentCard.style.transform = `translateX(${direction === "next" ? "-100%" : "100%"})`;
  currentCard.style.opacity = "0";

  nextCard.style.transform = `translateX(${direction === "next" ? "100%" : "-100%"})`;
  nextCard.style.opacity = "1";
  nextCard.classList.add("active");

  setTimeout(() => {
    nextCard.style.transform = "translateX(0)";
  }, 10);

  setTimeout(() => {
    currentCard.classList.remove("active");
  }, 500);

  currentIndex = newIndex;
};

document.getElementById("next").addEventListener("click", () => {
  let newIndex = currentIndex + 1;
  if (newIndex >= cards.length) newIndex = 0;
  showCard(newIndex, "next");
});

document.getElementById("prev").addEventListener("click", () => {
  let newIndex = currentIndex - 1;
  if (newIndex < 0) newIndex = cards.length - 1;
  showCard(newIndex, "prev");
});

cards[currentIndex].style.opacity = "1";
cards[currentIndex].style.transform = "translateX(0)";
cards[currentIndex].classList.add("active");
function formValidation() {
  const firstName = document.getElementById("firstName").value;
  const lastName = document.getElementById("lastName").value;
  const emial = document.getElementById("email").value;
  const subject = document.getElementById("subject").value;
  const feadback = document.getElementById("message").value;
  if (
    firstName === "" ||
    lastName === "" ||
    subject === "" ||
    feadback === "" ||
    emial === ""
  ) {
    alert("compelet your info");
  }

  if (emial.indexOf("@") === -1 || emial.indexOf(".") === -1) {
    alert("viald emial");
  }
}
const scrollBtn = document.getElementById("scrollTopBtn");

// لما تنزل الصفحة يظهر الزرار
window.onscroll = function () {
  if (
    document.body.scrollTop > 200 ||
    document.documentElement.scrollTop > 200
  ) {
    scrollBtn.style.display = "block"; // يظهر
  } else {
    scrollBtn.style.display = "none"; // يختفي
  }
};

// لما تدوس عليه يرجعلك للأعلى smoothly
scrollBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
