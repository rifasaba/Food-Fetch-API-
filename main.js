let container = document.querySelector(".container");
let searchBox = document.querySelector(".input");
let btn = document.querySelector(".btn");

const foodList = async (country) => {
  const list = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${country}`);
  const response = await list.json();
  if (!response.meals) return;
  container.innerHTML = "";



  for (let food of response.meals) {
    let div = document.createElement("div");
    let h2 = document.createElement("h2");
    let img = document.createElement("img");

    div.className = "box bg-orange-400";
    img.className = "img";
    h2.className = "food-name";

    img.src = food.strMealThumb;
    h2.textContent = food.strMeal;

    div.appendChild(img);
    div.appendChild(h2);
    container.appendChild(div);
  }
};

btn.addEventListener("click", (e) => {
  e.preventDefault();
  const searchInput = searchBox.value.trim();
  if (searchInput) {
    foodList(searchInput);
  }
});

document.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const searchInput = searchBox.value.trim();
    if (searchInput) {
      foodList(searchInput);
    }
  }
});
