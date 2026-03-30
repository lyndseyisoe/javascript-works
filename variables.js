let temperature = 22;
let motionDetected = true;
let lightStatus;
let timeOfDay = "afternoon";

if (temperature >= 25) {
    console.log("Turning on the air conditioner");
}

// Motion detection
if (motionDetected === true) {
    console.log("Turning on the lights");
} else {
    console.log("Turning off the lights");
}

// Time of day lighting
if (timeOfDay === "morning") {
    lightStatus = "off";
} else if (timeOfDay === "afternoon") {
    lightStatus = "dim";
} else if (timeOfDay === "evening") {
    lightStatus = "bright";
}

console.log("Light status:", lightStatus);