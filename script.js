
const alertButton = document.getElementById("alertButton");
const alertStatus = document.getElementById("alertStatus");

const emergencyNumber = "+919717365884";

const originalButton = `
    <i class="fa-solid fa-bell"></i>
    <span>SEND EMERGENCY ALERT</span>
    <i class="fa-solid fa-arrow-right"></i>
`;

alertButton.addEventListener("click", function () {

    if (!navigator.geolocation) {
        showSMSWithoutLocation();
        return;
    }

    alertButton.disabled = true;

    alertButton.innerHTML =
        '<i class="fa-solid fa-location-dot"></i>' +
        '<span>GETTING LOCATION...</span>';

    alertStatus.textContent =
        "Please allow location access.";

    navigator.geolocation.getCurrentPosition(

        function (position) {

            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            const mapLink =
                `https://maps.google.com/?q=${latitude},${longitude}`;

            const message =
                `EMERGENCY ALERT! Sachin Kumar needs assistance. ` +
                `Blood Group: O+. ` +
                `Vehicle Number: XXXX. ` +
                `Accident Location: ${mapLink}`;

            openSMS(message);

        },

        function (error) {

            console.warn("Location error:", error.message);

            showSMSWithoutLocation();

        },

        {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 0
        }

    );

});


function showSMSWithoutLocation() {

    const message =
        "EMERGENCY ALERT! Sachin Kumar needs immediate assistance. " +
        "Vehicle Number: XXXX. " +
        "Location could not be obtained. Please contact immediately.";

    openSMS(message);

}


function openSMS(message) {

    alertStatus.textContent =
        "Opening your SMS application. Please review and press Send.";

    alertButton.disabled = false;
    alertButton.innerHTML = originalButton;

    const smsURL =
        `sms:${emergencyNumber}?body=${encodeURIComponent(message)}`;

    window.location.href = smsURL;

}
