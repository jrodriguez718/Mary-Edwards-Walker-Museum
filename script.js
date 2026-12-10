
/* ==================================
   MUSEUM POPUP FUNCTIONS
================================== */

// Find every plaque that opens a popup
const popupButtons = document.querySelectorAll("[data-popup]");

// Find every popup close button
const closeButtons = document.querySelectorAll("[data-close]");

// Open a popup when a plaque is clicked
popupButtons.forEach(button => {

    button.addEventListener("click", () => {

        const popupId = button.dataset.popup;

        const popup = document.getElementById(popupId);

        if (popup) {
            popup.showModal();
        }

    });

});


// Close a popup when its X button is clicked
closeButtons.forEach(button => {

    button.addEventListener("click", () => {

        const popup = button.closest("dialog");

        if (popup) {
            popup.close();
        }

    });

});


// Close a popup when visitors click outside it
document.querySelectorAll("dialog.popup").forEach(popup => {

    popup.addEventListener("click", event => {

        if (event.target === popup) {
            popup.close();
        }

    });

});


// Allow visitors to close popups using Escape
document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        document.querySelectorAll("dialog.popup[open]").forEach(popup => {
            popup.close();
        });

    }

});
