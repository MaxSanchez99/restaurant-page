import "./styles.css";
import init from "./init.js";
import menu from "./menu.js";
import contact from "./contact.js";

console.log("We are working!!")

const contentDiv = document.getElementById("content")
const homeBtn = document.getElementById("home");
const menuBtn = document.getElementById("menu");
const contactBtn = document.getElementById("contact");

homeBtn.addEventListener("click", () => {
    while (contentDiv.firstChild) {
        contentDiv.removeChild(contentDiv.firstChild)
    }
    init();
});

menuBtn.addEventListener("click", () => {
    while (contentDiv.firstChild) {
        contentDiv.removeChild(contentDiv.firstChild)
    }
    menu();
})

contactBtn.addEventListener("click", () => {
    while (contentDiv.firstChild) {
        contentDiv.removeChild(contentDiv.firstChild)
    }
    contact();
})