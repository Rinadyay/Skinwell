
console.log("Skinwell JavaScript is working!");

// Get elements from the HTML page
const buildButton = document.getElementById("buildRoutine");
const result = document.getElementById("routineResult");

function buildMyRoutine() {

    // Get the visitor's selections
    const skinType = document.getElementById("skinType").value;
    const outdoorTime = document.getElementById("outdoorTime").value;

    let routine = "";

    // Check if both options have been selected
    if (skinType === "" || outdoorTime === "") {

        result.textContent = "Please choose your skin type and outdoor time first.";

    } else {

        // Recommendations based on skin type
        if (skinType === "oily") {
            routine = "For oily skin: Use a lightweight, oil-free moisturizer.";
        }
        else if (skinType === "dry") {
            routine = "For dry skin: Use a gentle cleanser and a richer moisturizer.";
        }
        else if (skinType === "combination") {
            routine = "For combination skin: Use a lightweight moisturizer and add extra moisture to dry areas if needed.";
        }
        else if (skinType === "sensitive") {
            routine = "For sensitive skin: Choose gentle, fragrance-free products.";
        }
        else {
            routine = "For normal skin: Use a gentle cleanser and a comfortable daily moisturizer.";
        }

        // Sunscreen advice for everyone
        routine += "\n\n☀️ SUN PROTECTION: No matter your skin type or outdoor activity, wear broad-spectrum SPF 50 when you are outside during daylight.";

        // UV index reminder
        routine += "\n\nUV REMINDER: When the UV index reaches 3 or higher, sun protection is especially important. Seek shade and consider protective clothing and a hat.";

        // Additional advice based on outdoor time
        if (outdoorTime === "indoors") {
            routine += "\n\nDaily tip: Reapply sunscreen if you go outdoors or spend extended time in direct sunlight.";
        }
        else if (outdoorTime === "some") {
            routine += "\n\nOutdoor tip: Reapply sunscreen about every two hours while outdoors, and after heavy sweating.";
        }
        else {
            routine += "\n\nOutdoor tip: Reapply sunscreen about every two hours, and after heavy sweating. Wear a hat and seek shade whenever possible.";
        }

        // Display the personalized routine
        result.textContent = routine;
    }
}

// Run the function when the button is clicked
if (buildButton && result) {
    buildButton.addEventListener("click", buildMyRoutine);
}
// Skin questionnaire submission
const skinForm = document.querySelector("#skin-form form");

if (skinForm) {
    skinForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const visitorName = document.getElementById("visitorName").value;
        const selectedSkin = document.querySelector('input[name="skinType"]:checked').value;

        document.getElementById("formMessage").textContent =
            "Thank you, " + visitorName + "! Your selected skin type is " + selectedSkin + ".";
    });
}