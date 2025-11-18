import heroImg from "./images/restaurant.jpg"

export default function initPageLoad() {
    const contentDiv = document.getElementById("content");

    const img = document.createElement('img');
    img.src = heroImg;
    img.alt = "restaurant";
    contentDiv.appendChild(img);

    const titleDiv = document.createElement('div');
    titleDiv.innerText = 'My Restaurant Page';
    contentDiv.appendChild(titleDiv);

    const descriptionDiv = document.createElement('div');
    descriptionDiv.innerText = `Welcome to our cozy, chef-driven restaurant where fresh ingredients, 
    bold flavors, and warm hospitality come together to create an unforgettable dining experience. Whether you’re joining us for a casual lunch, a special dinner, or a relaxing evening with friends, our menu features a thoughtful selection of dishes crafted with care and inspired by seasonal produce. Sit back, savor every bite, and enjoy an atmosphere designed to make you feel right at home.`;
    contentDiv.appendChild(descriptionDiv);
}