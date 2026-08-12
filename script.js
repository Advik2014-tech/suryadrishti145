let currentAngle = 45;
let autoMode = true;

let leftLight = 850;
let rightLight = 810;


// ================================
// UPDATE ANGLE
// ================================

function setAngle(angle) {

    autoMode = false;

    currentAngle = angle;

    document.getElementById("angleValue").textContent = angle;

    document.getElementById("angleProgress").style.width =
        ((angle / 90) * 100) + "%";

    document.getElementById("trackingStatus").textContent =
        "MANUAL CONTROL";

    document.getElementById("directionMarker").style.left =
        ((angle / 90) * 70 + 15) + "%";

    sendToESP32("/angle?value=" + angle);
}


// ================================
// AUTO TRACKING
// ================================

function toggleAuto() {

    autoMode = !autoMode;

    const status =
        document.getElementById("trackingStatus");

    if (autoMode) {

        status.textContent = "AUTO TRACKING";

        sendToESP32("/auto?value=1");

    } else {

        status.textContent = "MANUAL MODE";

        sendToESP32("/auto?value=0");
    }
}


// ================================
// SEND COMMAND TO ESP32
// ================================

async function sendToESP32(command) {

    /*
       Replace this IP with the IP address
       displayed by your ESP32.

       Example:
       http://192.168.1.25
    */

    const ESP32_IP = "http://192.168.1.25";

    try {

        await fetch(ESP32_IP + command);

        console.log("ESP32 command sent:", command);

    } catch (error) {

        console.log(
            "ESP32 not connected yet.",
            error
        );
    }
}


// ================================
// SIMULATED SENSOR DATA
// ================================

function updateSensors() {

    if (!autoMode) return;

    leftLight =
        Math.floor(650 + Math.random() * 300);

    rightLight =
        Math.floor(650 + Math.random() * 300);

    document.getElementById("leftLight")
        .textContent = leftLight;

    document.getElementById("rightLight")
        .textContent = rightLight;

    document.getElementById("leftBar")
        .style.width =
        (leftLight / 1000 * 100) + "%";

    document.getElementById("rightBar")
        .style.width =
        (rightLight / 1000 * 100) + "%";


    const difference =
        leftLight - rightLight;


    if (Math.abs(difference) > 80) {

        if (difference > 0) {

            currentAngle -= 1;

        } else {

            currentAngle += 1;
        }


        currentAngle =
            Math.max(0, Math.min(90, currentAngle));


        document.getElementById("angleValue")
            .textContent = currentAngle;

        document.getElementById("angleProgress")
            .style.width =
            ((currentAngle / 90) * 100) + "%";


        document.getElementById("directionMarker")
            .style.left =
            ((currentAngle / 90) * 70 + 15) + "%";
    }
}


// ================================
// START SYSTEM
// ================================

setInterval(updateSensors, 1200);