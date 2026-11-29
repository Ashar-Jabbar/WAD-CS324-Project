import { loadLazyImages } from "./pages/js/shared.js";

document.addEventListener("DOMContentLoaded", () => {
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

    // Structured array with unique IDs and prices for .find() and .reduce()
    const todayOutfit = [
        {
            id: "item-top",
            name: "Outfit Top",
            price: 3500,
            image: "outfit-top.jpg"
        },
        {
            id: "item-bottom",
            name: "Outfit Bottom",
            price: 4200,
            image: "outfit-bottom.jpg"
        },
        {
            id: "item-shoes",
            name: "Footwear",
            price: 6800,
            image: "outfit-shoes.jpg"
        }
    ];

    const tips = [
        "Stick to two or three main colours in your outfit.",
        "Wear clothes that fit your body comfortably.",
        "Complete your look with suitable accessories."
    ];

    // State array holding selected outfit objects
    let selectedOutfit = [];

    const colorContainer = document.getElementById("colors");
    const stepsContainer = document.getElementById("steps");
    const featuresContainer = document.getElementById("features");
    const outfitContainer = document.getElementById("today-outfit");
    const outfitSummary = document.getElementById("outfit-summary");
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

    // Render Today's Outfit items with data-id attributes for Event Delegation
    todayOutfit.forEach(item => {
        const wrapper = document.createElement("div");
        wrapper.className = "outfit-item";
        wrapper.dataset.id = item.id;

        const image = document.createElement("img");
        image.className = "pic_s";
        image.dataset.src = `assets/images/${item.image}`;
        image.alt = item.name;

        const label = document.createElement("p");
        label.textContent = `${item.name} (Rs. ${item.price})`;

        wrapper.append(image, label);
        outfitContainer.appendChild(wrapper);
    });

    // Helper function using .reduce() to calculate live summary metrics
    function updateOutfitSummary() {
        const totalCost = selectedOutfit.reduce((accumulator, item) => {
            return accumulator + item.price;
        }, 0);

        const itemNames = selectedOutfit.map(item => item.name).join(", ");
        const details = selectedOutfit.length > 0 ? ` (${itemNames})` : "";

        outfitSummary.textContent = `Selected: ${selectedOutfit.length} item(s)${details} | Total Value: Rs. ${totalCost}`;
    }

    // Event Delegation: single listener on parent container (#today-outfit)
    outfitContainer.addEventListener("click", (e) => {
        // Traverse up from clicked child (e.g., <img> or <p>) to .outfit-item
        const clickedCard = e.target.closest(".outfit-item");
        if (!clickedCard) {
            return;
        }

        const itemId = clickedCard.dataset.id;

        // Use .find() to locate the clicked item's object in the dataset
        const matchedItem = todayOutfit.find(item => item.id === itemId);
        if (!matchedItem) {
            return;
        }

        // Toggle selection in selectedOutfit array
        const existingIndex = selectedOutfit.findIndex(item => item.id === itemId);
        if (existingIndex === -1) {
            selectedOutfit.push(matchedItem);
            clickedCard.classList.add("selected");
        } else {
            selectedOutfit.splice(existingIndex, 1);
            clickedCard.classList.remove("selected");
        }

        // Recompute and update live summary via .reduce()
        updateOutfitSummary();
    });

    tips.forEach(tip => {
        const item = document.createElement("li");
        item.textContent = tip;
        tipsContainer.appendChild(item);
    });

    loadLazyImages();
});
