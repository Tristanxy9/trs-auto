/* =====================================
   TANROYALE AUTOMOBILES
   UI 02 - BRAND CAROUSEL & CUSTOMER UID
===================================== */

console.log("Tanroyale is running");


// 1. CUSTOMER UID GENERATION

function generateUID() {

    const numbers = new Uint32Array(2);

    crypto.getRandomValues(numbers);

    const first = 100 + (numbers[0] % 900);
    const second = 100 + (numbers[1] % 900);

    return first + "-" + second;

}


// 2. GENERATE FRESH UID EVERY UI02 LOAD

const customerUID = generateUID();

sessionStorage.setItem("tanRoyaleUID", customerUID);

// Reset previous copy verification
sessionStorage.removeItem("tanRoyaleUIDCopied");


// 3. DISPLAY CUSTOMER UID

const uidDisplay = document.getElementById("customerUID");

uidDisplay.textContent = customerUID;


// 4. UID ELEMENTS

const copyButton = document.getElementById("copyButton");

const copyButtonText = document.getElementById("copyButtonText");

const uidNote = document.getElementById("uidNote");


// 5. CHECK UID COPY AUTHORIZATION

function isUIDCopied() {

    const savedUID = sessionStorage.getItem("tanRoyaleUID");

    const copiedUID = sessionStorage.getItem("tanRoyaleUIDCopied");

    return savedUID === customerUID && copiedUID === customerUID;

}


// 6. COPY CUSTOMER UID

copyButton.addEventListener("click", async function() {

    try {

        await navigator.clipboard.writeText(customerUID);

        // Record successful clipboard operation
        sessionStorage.setItem("tanRoyaleUIDCopied", customerUID);

        copyButtonText.textContent = "COPIED ✓";

        uidNote.textContent = "Your identification code has been copied successfully.";

        uidNote.style.color = "#DAA520";

    }

    catch (error) {

        uidNote.textContent = "Copy failed. Please try again.";

        uidNote.style.color = "#D08080";

        console.error("UID copying failed:", error);

    }

});


// 7. BRAND DATA

const brands = [

    {
        name: "Audi",
        image: "images/audi-logo.jpg"
    },

    {
        name: "Mercedes",
        image: "images/mercedes-logo"
    },

    {
        name: "Lamborghini",
        image: "images/lamborghini-logo.jpg"
    },

    {
        name: "Ferrari",
        image: "images/ferrari-logo.jpg"
    },

    {
        name: "Jeep",
        image: "images/jeep-logo.png"
    }

];


// 8. INITIAL CENTER BRAND

let selectedBrandIndex = 2;


// 9. HTML ELEMENTS

const brandCarousel = document.getElementById("brandCarousel");

const previousButton = document.getElementById("previousButton");

const nextButton = document.getElementById("nextButton");


// 10. CHECK BEFORE BRAND SELECTION

function checkUIDBeforeSelection() {

    if (!isUIDCopied()) {

        alert("Please copy your Customer Identification Code before selecting a brand.");

        return false;

    }

    return true;

}


// 11. GET BRAND POSITION

function getBrandIndex(position) {

    return (position + brands.length) % brands.length;

}


// 12. DISPLAY THREE BRANDS

function displayBrands() {

    brandCarousel.innerHTML = "";

    // Previous, selected, and next brand
    const positions = [-1, 0, 1];

    positions.forEach(function(position) {

        const index = getBrandIndex(selectedBrandIndex + position);

        const brand = brands[index];

        const brandCard = document.createElement("div");

        brandCard.classList.add("brand-card");

        if (position === 0) {

            brandCard.classList.add("active");

        }


        // CREATE SQUARE LOGO CONTAINER

        const logoBox = document.createElement("div");

        logoBox.classList.add("brand-logo-box");


        // CREATE LOGO IMAGE

        const brandImage = document.createElement("img");

        brandImage.src = brand.image;

        brandImage.alt = brand.name + " logo";


        // CREATE BRAND NAME

        const brandName = document.createElement("span");

        brandName.textContent = brand.name;


        // ASSEMBLE BRAND CARD

        logoBox.appendChild(brandImage);

        brandCard.appendChild(logoBox);

        brandCard.appendChild(brandName);


        // CLICK BRAND TO CENTER OR CONFIRM

        brandCard.addEventListener("click", function() {

            // REQUIRE UID COPYING FIRST

            if (!checkUIDBeforeSelection()) {

                return;

            }


            // IF SELECTED BRAND IS ALREADY CENTERED

            if (position === 0) {

                const selectedBrand = brands[selectedBrandIndex];

                sessionStorage.setItem(
                    "selectedTanRoyaleBrand",
                    selectedBrand.name
                );

                window.location.href = "ui03.html";

                return;

            }


            // MOVE CLICKED BRAND TO CENTER

            selectedBrandIndex = index;

            displayBrands();

        });


        brandCarousel.appendChild(brandCard);

    });

}


// 13. PREVIOUS BRAND BUTTON

previousButton.addEventListener("click", function() {

    if (!checkUIDBeforeSelection()) {

        return;

    }

    selectedBrandIndex = getBrandIndex(selectedBrandIndex - 1);

    displayBrands();

});


// 14. NEXT BRAND BUTTON

nextButton.addEventListener("click", function() {

    if (!checkUIDBeforeSelection()) {

        return;

    }

    selectedBrandIndex = getBrandIndex(selectedBrandIndex + 1);

    displayBrands();

});


// 15. INITIAL DISPLAY

displayBrands();