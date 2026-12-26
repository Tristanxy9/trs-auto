/* =====================================
   TANROYALE AUTOMOBILES
   UI 04 - VEHICLE DETAILS
===================================== */


// 1. CHECK CUSTOMER UID

const customerUID = sessionStorage.getItem("tanRoyaleUID");

if (!customerUID) {

    alert("Your customer identification could not be found.");

    window.location.href = "index.html";

}


// 2. GET SELECTED VEHICLE

const selectedModel = sessionStorage.getItem(
    "selectedTanRoyaleModel"
);

const selectedImage = sessionStorage.getItem(
    "selectedTanRoyaleModelImage"
);


if (!selectedModel || !selectedImage) {

    alert("Please select a vehicle first.");

    window.location.href = "ui03.html";

}


// 3. GET HTML ELEMENTS

const vehicleName = document.getElementById("vehicleName");

const mainCarImage = document.getElementById("mainCarImage");

const specificationsContent = document.getElementById(
    "specificationsContent"
);

const prevImageButton = document.getElementById("prevImage");

const nextImageButton = document.getElementById("nextImage");

const imageDots = document.querySelectorAll(".image-dot");

const backButton = document.getElementById("backButton");

const inspectionButton = document.getElementById(
    "inspectionButton"
);


// 4. DISPLAY VEHICLE NAME

vehicleName.textContent = selectedModel.toUpperCase();


// 5. VEHICLE SPECIFICATIONS DATABASE

const vehicleSpecifications = {

    // ================================
    // AUDI
    // ================================

    "Audi RS5 Coupé": {

        engine: {
            "Engine": "2.9L Twin-Turbo V6",
            "Horsepower": "450 PS (444 HP)",
            "Torque": "600 Nm",
            "Transmission": "8-speed Tiptronic",
            "Drivetrain": "AWD (quattro)"
        },

        details: {
            "Fuel": "Petrol (58L tank)",
            "Mileage": "~1,800 km odometer (6 mos. weekend use) / ~590-625 km max range (~10.2-10.8 km/L)",
            "Exterior": "2-door Coupé (Glossy Black)",
            "Seating": "4",
            "Condition": "Second-Hand (6 mos. use)",
            "History": "1st Owner, Casa-Maintained, Weekend Car, Repaint from its Original Color, No Accident History"
        }

    },

    "Audi RS7 Sportback": {

        engine: {
            "Engine": "4.0L Twin-Turbo V8 (MHEV)",
            "Horsepower": "630 PS (621 HP)",
            "Torque": "850 Nm",
            "Transmission": "8-speed Tiptronic",
            "Drivetrain": "AWD (quattro)"
        },

        details: {
            "Fuel": "Petrol (73L tank)",
            "Mileage": "0 km odometer / ~580-600 km max range (~8.0-8.3 km/L)",
            "Exterior": "5-door Sportback (Glossy White)",
            "Seating": "5",
            "Condition": "Brand-New",
            "History": ""
        }

    },

    "Audi R8 Spyder": {

        engine: {
            "Engine": "5.2L Naturally Aspirated V10",
            "Horsepower": "620 PS (611 HP)",
            "Torque": "580 Nm",
            "Transmission": "7-speed S tronic (Dual-Clutch)",
            "Drivetrain": "AWD (quattro)"
        },

        details: {
            "Fuel": "Petrol (80L tank)",
            "Mileage": "0 km odometer / ~595-600 km max range (~7.5 km/L)",
            "Exterior": "2-door Convertible / Roadster (Glossy Red)",
            "Seating": "2",
            "Condition": "Brand-New",
            "History": "None"
        }

    },


    // ================================
    // MERCEDES-BENZ
    // ================================

    "Mercedes AMG GT R Pro": {

        engine: {
            "Engine": "4.0L Twin-Turbo V8",
            "Horsepower": "585 PS (577 HP)",
            "Torque": "700 Nm",
            "Transmission": "7-speed AMG SPEEDSHIFT DCT (Dual-Clutch)",
            "Drivetrain": "RWD"
        },

        details: {
            "Fuel": "Petrol (75L tank)",
            "Mileage": "~900 km odometer (3 mos. weekend use) / ~605 km max range (~8.1 km/L)",
            "Exterior": "2-door Coupé (Glossy Grey)",
            "Seating": "2",
            "Condition": "Second-Hand (3 mos. use)",
            "History": "1st Owner, Casa-Maintained, Daily Car, No Accident History"
        }

    },

    "Mercedes AMG SL 63": {

        engine: {
            "Engine": "4.0L Twin-Turbo V8",
            "Horsepower": "585 PS (577 HP)",
            "Torque": "800 Nm",
            "Transmission": "9-speed AMG SPEEDSHIFT MCT",
            "Drivetrain": "AWD (4MATIC+)"
        },

        details: {
            "Fuel": "Petrol (70L tank)",
            "Mileage": "0 km odometer / ~505-540 km max range (~7.2-7.7 km/L)",
            "Exterior": "2-door Convertible / Roadster (Glossy Red)",
            "Seating": "4",
            "Condition": "Brand-New",
            "History": "None"
        }

    },

    "Mercedes GLS 600 Maybach": {

        engine: {
            "Engine": "4.0L Twin-Turbo V8 (48V Mild-Hybrid)",
            "Horsepower": "557 PS (550 HP)",
            "Torque": "770 Nm",
            "Transmission": "9-speed 9G-TRONIC Automatic",
            "Drivetrain": "AWD (4MATIC)"
        },

        details: {
            "Fuel": "Petrol (90L tank)",
            "Mileage": "0 km odometer / ~575 km max range (~6.4 km/L)",
            "Exterior": "5-door SUV (Glossy Black)",
            "Seating": "4 or 5 (Executive 4-seat rear lounge optional)",
            "Condition": "Brand-New",
            "History": "None"
        }

    },


    // ================================
    // LAMBORGHINI
    // ================================

    "Lamborghini Aventador S Roadster": {

        engine: {
            "Engine": "6.5L Naturally Aspirated V12",
            "Horsepower": "740 PS (730 HP)",
            "Torque": "690 Nm",
            "Transmission": "7-speed ISR (Automated Manual)",
            "Drivetrain": "AWD"
        },

        details: {
            "Fuel": "Petrol (85L-90L tank)",
            "Mileage": "~1,200 km odometer (4 mos. weekend use) / ~380-530 km max range (~4.5-5.9 km/L)",
            "Exterior": "2-door Convertible / Roadster (Glossy Red)",
            "Seating": "2",
            "Condition": "Second-Hand (4 mos. use)",
            "History": "1st Owner, Casa-Maintained, Weekend Car, No Accident History"
        }

    },

    "Lamborghini Aventador SV Roadster": {

        engine: {
            "Engine": "6.5L Naturally Aspirated V12",
            "Horsepower": "750 PS (740 HP)",
            "Torque": "690 Nm",
            "Transmission": " 7-speed ISR (Automated Manual)",
            "Drivetrain": "AWD"
        },

        details: {
            "Fuel": "Petrol (90L tank)",
            "Mileage": "0 km odometer / ~420-560 km max range (~4.7-6.25 km/L)",
            "Exterior": "2-door Convertible / Roadster (Glossy Green)",
            "Seating": "2",
            "Condition": "Brand-New",
            "History": "None"
        }

    },

    "Lamborghini Revuelto Roadster": {

        engine: {
            "Engine": "6.5L Naturally Aspirated V12 + 3 Electric Motors (Plug-in Hybrid)",
            "Horsepower": "1,015 PS (1,001 HP) combined (825 PS V12 + 190 PS electric)",
            "Torque": "807 Nm combined (725 Nm V12 + 82 Nm rear electric)",
            "Transmission": "8-speed Dual-Clutch (DCT)",
            "Drivetrain": "AWD"
        },

        details: {
            "Fuel": "Plug-in Hybrid (90L tank + 3.8 kWh battery)",
            "Mileage": "0 km odometer / ~500-600 km max range (~5.6-6.7 km/L WLTP; ~10 km EV-only)",
            "Exterior": "2-door Coupé with scissor doors (Glossy Verde Hydra)",
            "Seating": "2",
            "Condition": "Brand-New",
            "History": "None"
        }

    },


    // ================================
    // FERRARI
    // ================================

    "Ferrari 488 Pista": {

        engine: {
            "Engine": "3.9L Twin-Turbo V8",
            "Horsepower": "720 PS (710 HP)",
            "Torque": "770 Nm",
            "Transmission": " 7-speed F1 Dual-Clutch (DCT)",
            "Drivetrain": "RWD"
        },

        details: {
            "Fuel": "Petrol (78L tank)",
            "Mileage": "~1,800 km odometer (6 mos. weekend use) / ~610-680 km max range (~7.8-8.7 km/L)",
            "Exterior": "2-door Coupé (Original Glossy Red)",
            "Seating": "2",
            "Condition": "Second-Hand",
            "History": "1st Owner, Casa-Maintained, Weekend Car, No Accident History"
        }

    },

    "Ferrari 488 Mansory Spider": {

        engine: {
            "Engine": "3.9L Twin-Turbo V8",
            "Horsepower": "790 PS (779 HP)",
            "Torque": "870 Nm",
            "Transmission": "7-speed F1 Dual-Clutch (DCT)",
            "Drivetrain": "RWD"
        },

        details: {
            "Fuel": "Petrol (78L tank)",
            "Mileage": "0 km odometer / ~580-605 km max range (~7.5-7.8 km/L)",
            "Exterior": "2-door Convertible / Roadster with forged carbon aero kit (Original Glossy Red)",
            "Seating": "2",
            "Condition": "Brand-New",
            "History": "None"
        }

    },

    "Ferrari SF90 Stradale": {

        engine: {
            "Engine": "4.0L Twin-Turbo V8 + 3 Electric Motors (Plug-in Hybrid)",
            "Horsepower": "1,000 PS (986 HP) combined (780 PS V8 + 220 PS electric)",
            "Torque": "800 Nm (V8 peak; combined system torque ~900+ Nm)",
            "Transmission": "8-speed F1 Dual-Clutch (DCT)",
            "Drivetrain": "AWD"
        },

        details: {
            "Fuel": "Plug-in Hybrid (68L tank + 7.9 kWh battery)",
            "Mileage": "0 km odometer / ~500-525 km max range (~7.4-7.7 km/L; ~25 km EV-only)",
            "Exterior": "2-door Coupé (Original Glossy Red)",
            "Seating": "2",
            "Condition": "Brand-New",
            "History": "None"
        }

    },


    // ================================
    // JEEP
    // ================================

    "Jeep Wrangler Rubicon": {

        engine: {
            "Engine": "2.0L Turbocharged Inline-4",
            "Horsepower": "272 PS (268 HP) (285 HP / 289 PS in US 3.6L V6)",
            "Torque": "400 Nm",
            "Transmission": "8-speed Automatic",
            "Drivetrain": "4WD (4:1 Rock-Trac Full-Time 4WD)"
        },

        details: {
            "Fuel": "Petrol (81.4L tank)",
            "Mileage": "0 km odometer / ~715-835 km max range (~8.8-10.3 km/L combined)",
            "Exterior": "4-door SUV (5-door including rear swing gate) (Glossy Black)",
            "Seating": "5",
            "Condition": "Brand-New",
            "History": "None"
        }

    },

    "Jeep Gladiator Rubicon": {

        engine: {
            "Engine": "3.6L Naturally Aspirated Pentastar V6",
            "Horsepower": "289 PS (285 HP)",
            "Torque": "353 Nm (260 lb-ft)",
            "Transmission": "8-speed Automatic",
            "Drivetrain": "4WD (4:1 Rock-Trac Full-Time / Part-Time 4WD)"
        },

        details: {
            "Fuel": "Petrol (83.3L / 22-gal tank)",
            "Mileage": "0 km odometer / ~600-675 km max range (~7.2-8.1 km/L combined)",
            "Exterior": "4-door Crew Cab Pickup Truck (Glossy Black)",
            "Seating": "5",
            "Condition": "Brand-New",
            "History": "None"
        }

    },

    "Jeep Grand Wagoneer": {

        engine: {
            "Engine": "3.0L Hurricane Twin-Turbo Inline-6",
            "Horsepower": "426 PS (420 HP)",
            "Torque": "635 Nm (468 lb-ft)",
            "Transmission": "8-speed Automatic",
            "Drivetrain": "4WD (Quadra-Drive II)"
        },

        details: {
            "Fuel": "Petrol (100.3L / 26.5-gal tank)",
            "Mileage": "0 km odometer / ~850 km max range (~8.1-8.5 km/L combined; 19-20 MPG)",
            "Exterior": "4-door Full-Size SUV (5-door including power liftgate) (Glossy White)",
            "Seating": "5",
            "Condition": "Brand-New",
            "History": "None"
        }

    }

};


// 6. VEHICLE SELLING PRICES (USD)

const vehiclePricesUSD = {

    "Jeep Wrangler Rubicon": 57750,
    "Jeep Gladiator Rubicon": 60250,
    "Jeep Grand Wagoneer": 108000,

    "Ferrari 488 Pista": 356000,
    "Ferrari 488 Mansory Spider": 404000,
    "Ferrari SF90 Stradale": 434000,

    "Lamborghini Aventador S Roadster": 466500,
    "Lamborghini Aventador SV Roadster": 709000,
    "Lamborghini Revuelto Roadster": 729000,

    "Mercedes GLS 600 Maybach": 199000,
    "Mercedes AMG GT R Pro": 179000,
    "Mercedes AMG SL 63": 190000,

    "Audi R8 Spyder": 209000,
    "Audi RS5 Coupé": 62000,
    "Audi RS7 Sportback": 149200

};


// 7. FIXED CURRENCY EXCHANGE RATES

// These are fixed reference rates.
// They do not update automatically.

const currencyRates = {

    USD: 1,
    PHP: 64.0725,
    AUD: 1.53529,
    CAD: 1.43409,
    EUR: 0.93374

};


// 8. SELECTED CURRENCY

let selectedCurrency = "USD";


// 9. PREPARE VEHICLE GALLERY

const vehicleImages = [

    selectedImage,

    selectedImage.replace("_P1.", "_P2."),

    selectedImage.replace("_P1.", "_P3."),

    selectedImage.replace("_P1.", "_P4.")

];

let currentImageIndex = 0;


// 10. DISPLAY VEHICLE IMAGE

function displayImage() {

    mainCarImage.src = vehicleImages[currentImageIndex];

    mainCarImage.alt = selectedModel;

    imageDots.forEach(function(dot, index) {

        dot.classList.toggle(
            "active",
            index === currentImageIndex
        );

    });

}


mainCarImage.onerror = function() {

    console.error(
        "Vehicle image not found: " +
        vehicleImages[currentImageIndex]
    );

};


// 11. NEXT IMAGE

nextImageButton.addEventListener("click", function() {

    currentImageIndex++;

    if (currentImageIndex >= vehicleImages.length) {

        currentImageIndex = 0;

    }

    displayImage();

});


// 12. PREVIOUS IMAGE

prevImageButton.addEventListener("click", function() {

    currentImageIndex--;

    if (currentImageIndex < 0) {

        currentImageIndex = vehicleImages.length - 1;

    }

    displayImage();

});


imageDots.forEach(function(dot) {

    dot.addEventListener("click", function() {

        currentImageIndex = Number(dot.dataset.index);

        displayImage();

    });

});


// 13. DISPLAY VEHICLE SPECIFICATIONS

function displaySpecifications() {

    specificationsContent.innerHTML = "";

    const selectedSpecifications =
        vehicleSpecifications[selectedModel];


    // CHECK IF VEHICLE EXISTS

    if (!selectedSpecifications) {

        specificationsContent.textContent =
            "Specifications are currently unavailable.";

        return;

    }


    // ENGINE & PERFORMANCE

    const engineGroup = document.createElement("div");

    engineGroup.classList.add("spec-group");


    const engineTitle = document.createElement("h3");

    engineTitle.textContent = "ENGINE & PERFORMANCE";

    engineGroup.appendChild(engineTitle);


    Object.entries(selectedSpecifications.engine).forEach(
        function(entry) {

            createSpecificationRow(
                engineGroup,
                entry[0],
                entry[1]
            );

        }
    );


    specificationsContent.appendChild(engineGroup);


    // VEHICLE DETAILS

    const detailsGroup = document.createElement("div");

    detailsGroup.classList.add("spec-group");


    const detailsTitle = document.createElement("h3");

    detailsTitle.textContent = "VEHICLE DETAILS";

    detailsGroup.appendChild(detailsTitle);


    Object.entries(selectedSpecifications.details).forEach(
        function(entry) {

            createSpecificationRow(
                detailsGroup,
                entry[0],
                entry[1]
            );

        }
    );


    specificationsContent.appendChild(detailsGroup);


    // VEHICLE PRICE

    displayVehiclePrice();

}


// 14. CREATE SPECIFICATION ROW

function createSpecificationRow(container, label, value) {

    const row = document.createElement("div");

    row.classList.add("spec-row");


    const specLabel = document.createElement("span");

    specLabel.classList.add("spec-label");

    specLabel.textContent = label;


    const specValue = document.createElement("span");

    specValue.classList.add("spec-value");

    specValue.textContent = value || "—";


    row.appendChild(specLabel);

    row.appendChild(specValue);


    container.appendChild(row);

}


// 15. DISPLAY VEHICLE PRICE AND CURRENCY SELECTOR

function displayVehiclePrice() {

    const originalUSDPrice = vehiclePricesUSD[selectedModel];


    // CHECK IF PRICE EXISTS

    if (originalUSDPrice === undefined) {

        console.error(
            "Selling price not found for: " + selectedModel
        );

        return;

    }


    // CREATE PRICE SECTION

    const priceSection = document.createElement("div");

    priceSection.classList.add("price-section");


    // PRICE HEADING

    const priceHeading = document.createElement("h3");

    priceHeading.classList.add("price-heading");

    priceHeading.textContent = "SELLING PRICE";


    // PRICE DISPLAY CONTAINER

    const priceDisplay = document.createElement("div");

    priceDisplay.classList.add("price-display");


    // PRICE AMOUNT

    const priceAmount = document.createElement("span");

    priceAmount.classList.add("vehicle-price");

    priceAmount.id = "vehiclePrice";


    // CURRENCY DROPDOWN

    const currencySelect = document.createElement("select");

    currencySelect.classList.add("currency-select");

    currencySelect.id = "currencySelect";

    currencySelect.setAttribute(
        "aria-label",
        "Choose display currency"
    );


    const currencies = [
        { code: "USD", name: "USD - US Dollar" },
        { code: "PHP", name: "PHP - Philippine Peso" },
        { code: "AUD", name: "AUD - Australian Dollar" },
        { code: "CAD", name: "CAD - Canadian Dollar" },
        { code: "EUR", name: "EUR - Euro" }
    ];


    currencies.forEach(function(currency) {

        const option = document.createElement("option");

        option.value = currency.code;

        option.textContent = currency.name;

        currencySelect.appendChild(option);

    });


    // DEFAULT CURRENCY

    currencySelect.value = "USD";


    // ADD ELEMENTS

    priceDisplay.appendChild(priceAmount);

    priceDisplay.appendChild(currencySelect);


    // PRICE NOTE

    const priceNote = document.createElement("p");

    priceNote.classList.add("price-note");

    priceNote.textContent =
        "Displayed prices are converted using fixed reference rates.";


    priceSection.appendChild(priceHeading);

    priceSection.appendChild(priceDisplay);

    priceSection.appendChild(priceNote);


    specificationsContent.appendChild(priceSection);


    // INITIAL PRICE DISPLAY

    updateVehiclePrice(
        originalUSDPrice,
        "USD",
        priceAmount
    );


    // UPDATE WHEN CURRENCY CHANGES

    currencySelect.addEventListener("change", function() {

        selectedCurrency = currencySelect.value;

        updateVehiclePrice(
            originalUSDPrice,
            selectedCurrency,
            priceAmount
        );

    });

}


// 16. CONVERT AND FORMAT PRICE

function updateVehiclePrice(
    originalUSDPrice,
    currency,
    priceElement
) {

    const convertedPrice =
        originalUSDPrice * currencyRates[currency];


    const formattedPrice = new Intl.NumberFormat(
        "en-US",
        {
            style: "currency",
            currency: currency,
            maximumFractionDigits: 0
        }
    ).format(convertedPrice);


    priceElement.textContent = formattedPrice;

}


// 17. INSPECTION BUTTON

inspectionButton.addEventListener("click", function() {

    alert("Inspection calendar will be available soon.");

});


// 18. BACK TO UI03

backButton.addEventListener("click", function() {

    window.location.href = "ui03.html";

});


// 19. INITIALIZE UI04

displayImage();

displaySpecifications();