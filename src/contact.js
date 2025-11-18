

export default function contactPageLoad() {
    const contentDiv = document.getElementById("content");

    const contactDiv = document.createElement("div");
    contactDiv.innerText = "Contact"
    contentDiv.appendChild(contactDiv);

    const ulElement = document.createElement("ul");
    const data = ["John Doe", "XXX-XXX-XXXX", "myemail@email.com"];
    data.forEach((item) => {
        const liElem = document.createElement("li");
        liElem.innerText = item;
        ulElement.appendChild(liElem);
    });
    contentDiv.appendChild(ulElement)



}