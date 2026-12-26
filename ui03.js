/* =====================================
   TANROYALE AUTOMOBILES
   UI 03 - MODEL SELECTION
===================================== */


// 1. CHECK CUSTOMER UID

const customerUID = sessionStorage.getItem("tanRoyaleUID");

if (!customerUID) {

    alert("Your customer identification could not be found.");

    window.location.href = "index.html";

}


// 2. GET SELECTED BRAND

const selectedBrand = sessionStorage.getItem("selectedTanRoyaleBrand");

const modelContainer = document.getElementById("modelContainer");

const brandNote = document.getElementById("brandNote");


// 3. VEHICLE MODEL DATABASE

const vehicleModels = {

    "Audi": [
        {
            name: "Audi RS5 Coupé",
            image: "images/audi/RS5_Coupe_P1.jpg"
        },
        {
            name: "Audi RS7 Sportback",
            image: "images/audi/RS7_Sportback_P1.jpg"
        },
        {
            name: "Audi R8 Spyder",
            image: "images/audi/R8_Spyder_P1.jpg"
        }
    ],


    "Lamborghini": [
        {
            name: "Lamborghini Aventador S Roadster",
            image: "images/lamborghini/Aventador_S_P1.jpg"
        },
        {
            name: "Lamborghini Aventador SV Roadster",
            image: "images/lamborghini/Aventador_SV_P1.jpg"
        },
        {
            name: "Lamborghini Revuelto Roadster",
            image: "images/lamborghini/Revuelto_P1.jpg"
        }
    ],


    "Ferrari": [
        {
            name: "Ferrari 488 Pista",
            image: "images/ferrari/488_Pista_P1.jpg"
        },
        {
            name: "Ferrari 488 Mansory Spider",
            image: "images/ferrari/488_Mansory_P1.jpg"
        },
        {
            name: "Ferrari SF90 Stradale",
            image: "images/ferrari/SF90_Stradale_P1.jpg"
        }
    ],


    "Jeep": [
        {
            name: "Jeep Wrangler Rubicon",
            image: "images/jeep/Wrangler_Rubicon_P1.jpg"
        },
        {
            name: "Jeep Gladiator Rubicon",
            image: "images/jeep/Gladiator_Rubicon_P1.jpg"
        },
        {
            name: "Jeep Grand Wagoneer",
            image: "images/jeep/Grand_Wagoneer_P1.jpg"
        }
    ],

    "Mercedes": [
        {
            name: "Mercedes AMG GT R Pro",
            image: "images/mercedes/AMG_GTR_P1.jpg"
        },
        {
            name: "Mercedes AMG SL 63",
            image: "images/mercedes/AMG_SL63_P1.jpg"
        },
        {
            name: "Mercedes GLS 600 Maybach",
            image: "images/mercedes/GLS_600_P1.jpg"
        }
    ]

};


// 4. CHECK SELECTED BRAND

if (!selectedBrand) {

    alert("Please select a brand first.");

    window.location.href = "ui02.html";

}


// 5. DISPLAY VEHICLE MODELS

function displayModels() {

    modelContainer.innerHTML = "";

    const models = vehicleModels[selectedBrand];

    // Mercedes-Benz has no model selection yet

    if (!models) {

        brandNote.textContent =
            selectedBrand + " COLLECTION";

        modelContainer.innerHTML =
            "<p class='brand-note'>Models will be added soon.</p>";

        return;

    }


    brandNote.textContent = selectedBrand + " COLLECTION";


    models.forEach(function(model, index) {

        // Create model card

        const modelCard = document.createElement("div");

        modelCard.classList.add("model-card");


        // Create image container

        const imageBox = document.createElement("div");

        imageBox.classList.add("model-image-box");


        // Create vehicle image

        const vehicleImage = document.createElement("img");

        vehicleImage.src = model.image;

        vehicleImage.alt = model.name;

        vehicleImage.loading = "lazy";


        // Handle missing images

        vehicleImage.onerror = function() {

            console.error("Image not found: " + model.image);

            imageBox.innerHTML =
                "<p style='color:#DAA520; padding:20px;'>Image not found</p>";

        };


        // Create model name

        const modelName = document.createElement("span");

        modelName.classList.add("model-name");

        modelName.textContent = model.name;


        // Assemble card

        imageBox.appendChild(vehicleImage);

        modelCard.appendChild(imageBox);

        modelCard.appendChild(modelName);


        // CLICK MODEL TO OPEN UI04

        modelCard.addEventListener("click", function() {

            sessionStorage.setItem(
                "selectedTanRoyaleModel",
                model.name
            );

            sessionStorage.setItem(
                "selectedTanRoyaleModelImage",
                model.image
            );

            window.location.href = "ui04.html";

        });


        modelContainer.appendChild(modelCard);

    });

}


// 6. INITIALIZE UI03

if (selectedBrand) {

    displayModels();

}


// 7. BACK TO UI02

const backButton = document.getElementById("backButton");

backButton.addEventListener("click", function() {

    window.location.href = "ui02.html";

});