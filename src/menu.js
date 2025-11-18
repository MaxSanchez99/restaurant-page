

export default function menuPageLoad() {
    const contentDiv = document.getElementById("content");

    const titleDiv = document.createElement("div");
    titleDiv.innerText = "Menu";
    contentDiv.appendChild(titleDiv);

    const bevContainerDiv = document.createElement("div");
    bevContainerDiv.id = "bev-container"

    const bevTitleDiv = document.createElement("div")
    bevTitleDiv.innerText = "Beverages";
    bevContainerDiv.appendChild(bevTitleDiv);

    const ulElement = document.createElement("ul");
    const data = ["Lemonade", "Sprite", "Coke"];

    data.forEach((itemText) => {
        const liElement = document.createElement("li");
        liElement.innerText = itemText;
        ulElement.appendChild(liElement);
    });
    bevContainerDiv.appendChild(ulElement);
    contentDiv.appendChild(bevContainerDiv);

    const dishContainerDiv = document.createElement("div");
    dishContainerDiv.id = "dish-container";

    const dishTitleDiv = document.createElement("div");
    dishTitleDiv.innerText = "Popular Dishes";
    dishContainerDiv.appendChild(dishTitleDiv);

    const ulDish = document.createElement("ul");
    const dataDish = ["Burger and Fries", "Brisket Sandwich", "Fried Shrimp"];

    dataDish.forEach((dishText) => {
        const liElement = document.createElement("li");
        liElement.innerText = dishText;
        ulDish.appendChild(liElement);
    });
    dishContainerDiv.appendChild(ulDish);
    contentDiv.appendChild(dishContainerDiv);
}