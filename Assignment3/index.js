import { loadLazyImages } from "./pages/js/shared.js";

const colors = [
    "#315b49",
    "#8da7bd",
    "#c77954",
    "#28352e"
];

const steps = [
    {
        title: "1. Upload",
        description: "Add photos of your clothes."
    },
    {
        title: "2. Organise",
        description: "Organise your wardrobe into categories."
    },
    {
        title: "3. Get Outfits",
        description: "Discover new clothing combinations."
    }
];

const features = [
    {
        title: "My Wardrobe",
        image: "wardrobe-preview.jpg",
        link: "pages/html/wardrobe.html"
    },
    {
        title: "New Insight",
        image: "insight-preview.jpg",
        link: "pages/html/insight.html"
    }
];

const todayOutfit = [
    {
        name: "Outfit Top",
        image: "outfit-top.jpg"
    },
    {
        name: "Outfit Bottom",
        image: "outfit-bottom.jpg"
    },
    {
        name: "Footwear",
        image: "outfit-shoes.jpg"
    }
];

const tips = [
    "Stick to two or three main colours in your outfit.",
    "Wear clothes that fit your body comfortably.",
    "Complete your look with suitable accessories."
];

const colorContainer = document.getElementById("colors");
const stepsContainer = document.getElementById("steps");
const featuresContainer = document.getElementById("features");
const outfitContainer = document.getElementById("today-outfit");
const tipsContainer = document.getElementById("tips");

colors.forEach(color => {
    const box = document.createElement("div");
    box.className = "color";
    box.style.backgroundColor = color;
    colorContainer.appendChild(box);
});

steps.forEach(step => {
    const card = document.createElement("div");
    card.className = "step";

    const heading = document.createElement("h3");
    heading.textContent = step.title;

    const paragraph = document.createElement("p");
    paragraph.textContent = step.description;

    card.append(heading, paragraph);
    stepsContainer.appendChild(card);
});

features.forEach(feature => {
    const card = document.createElement("a");
    card.className = "card";
    card.href = feature.link;

    const image = document.createElement("img");
    image.className = "image";
    image.dataset.src = `assets/images/${feature.image}`;
    image.alt = feature.title;

    const heading = document.createElement("h3");
    heading.textContent = `${feature.title} →`;

    card.append(image, heading);
    featuresContainer.appendChild(card);
});

todayOutfit.forEach(item => {
    const image = document.createElement("img");
    image.className = "pic_s";
    image.dataset.src = `assets/images/${item.image}`;
    image.alt = item.name;
    outfitContainer.appendChild(image);
});

tips.forEach(tip => {
    const item = document.createElement("li");
    item.textContent = tip;
    tipsContainer.appendChild(item);
});

loadLazyImages();
