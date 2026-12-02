
// Get the elements from the HTML
const room = document.getElementById("room");
const light = document.getElementById("light");
const title = document.getElementById("title");

// Detect when the mouse moves inside the room
room.addEventListener("mousemove", function(event) {

    // Find the center of the room
    const roomCenterX = room.offsetWidth / 2;
    const roomCenterY = room.offsetHeight / 2;

    // Find the mouse position
    const mouseX = event.offsetX;
    const mouseY = event.offsetY;

    // Calculate the distance between the mouse and the center
    const distanceX = mouseX - roomCenterX;
    const distanceY = mouseY - roomCenterY;

    const distance = Math.sqrt(
        distanceX * distanceX + distanceY * distanceY
    );

    // Limit the distance so the effect doesn't get too extreme
    const amount = Math.min(distance / 250, 1);

    // Make the light smaller as the mouse moves away
    const lightSize = 220 - (amount * 150);

    light.style.width = lightSize + "px";
    light.style.height = lightSize + "px";

    // Spread out the letters as the mouse moves away
    const spacing = 15 + (amount * 20);

    title.style.letterSpacing = spacing + "px";

});

// Reset everything when the mouse leaves the room
room.addEventListener("mouseleave", function() {

    light.style.width = "220px";
    light.style.height = "220px";

    title.style.letterSpacing = "15px";

});
