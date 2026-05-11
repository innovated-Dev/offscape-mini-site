// Rendering Menu List
const menuContainer = document.getElementById("menuContainer");
console.log(menuContainer);

// Replace with your actual WhatsApp number
const WHATSAPP_LINK = "https://wa.me/2349110339553";

const menuItem = ["Home", "Book A Dispatch", "Contact Us"];

menuItem.forEach((item) => {
  const list = document.createElement("li");
  list.classList.add("menu-list");
  const anchor = document.createElement("a");
  anchor.classList.add("item");
  anchor.textContent = item;

  if (item === "Home") {
    anchor.href = "index.html";
  } else if (item === "Book A Dispatch") {
    anchor.href = "./book-a-dispatch.html";
  } else if (item === "Contact Us") {
    anchor.href = WHATSAPP_LINK;
    anchor.target = "_blank";
  }

  list.appendChild(anchor);
  menuContainer.appendChild(list);
});

// TYPE WRITER
const intro = document.getElementById("intro");

const introString = "Are You Struggling Because Of Unreliable Delivery ?";

let counter = 0;

const intervalID = setInterval(() => {
  const el = introString.slice(0, counter);
  counter++;
  intro.textContent = el;
  if (counter > introString.length) {
    setTimeout(() => {
      counter = 0;
    }, 1000);
  }
}, 100);

// Type writer 2
const dispatch = document.getElementById("dispatch");

const dispatchString = "Book A Dispatch at Offscape Delivery Service";

console.log(dispatchString.length);

let counterD = 44;

const dIntervalID = setInterval(() => {
  const el = dispatchString.slice(0, counterD);
  counterD--;
  dispatch.textContent = el;
  if (counterD < 0) {
    setTimeout(() => {
      counterD = dispatchString.length;
    }, 1000);
  }
}, 100);

/* KEY FEATURES */

const KeyFeatures = {
  feature1: {
    icon: "fa-solid fa-bolt",
    title: "Fast and Reliable Dispatch Service",
    body: "Our riders are real dispatchers located closer than you think, ready to deliver your goods seamlessly.",
  },

  feature2: {
    icon: "fa-solid fa-tag",
    title: "Customer-Friendly Pricing",
    body: "No huge budget needed. Whether you're a big brand, a pepper seller or normal customer, OffScape is built for everyone.",
  },

  feature3: {
    icon: "fa-solid fa-shield-halved",
    title: "Safe & Secure Handling",
    body: "All packages are handled with care and absolute security, no strings attached",
  },
};

const keyFeaturesArray = Object.values(KeyFeatures);
console.log(keyFeaturesArray);
keyFeaturesArray.forEach((keyFeature) => {
  const card = document.createElement("div");
  card.classList.add("card");
  card.innerHTML = `
    <i class="${keyFeature.icon}"></i>
    <h4>${keyFeature.title}</h4>
    <p>${keyFeature.body}</p>
  `;
  const featureSection = document.getElementById("keyFeatures");
  featureSection.appendChild(card);
});