const logButtons = document.querySelectorAll(".log-btn");
const foodItems = document.querySelectorAll(".food-item");
const totalCaloriesDisplay = document.querySelector(".goal strong");

let calories = [
    [],
    [],
    []
]

//updating totals for each meal
function updateTotal() {
  foodItems.forEach((item, index) => {
    const totalDisplay = item.querySelector(".meal-total");
    const list = item.querySelector(".meal-list");

    // Clear old list
    list.innerHTML = "";

    if (calories[index].length === 0) {
      totalDisplay.textContent = "0 cal";
    } else {
      // Calculate total
      let total = calories[index].reduce((sum, entry) => sum + entry.cal, 0);
      totalDisplay.textContent = `${total} cal`;

      // Add each food as <li>
      calories[index].forEach((entry, foodIndex) => {
        let li = document.createElement("li");
        li.textContent = `${entry.food} (${entry.cal}) `;

        // delete button
        let delBtn = document.createElement("button");
        delBtn.textContent = "🗑️";
        delBtn.style.marginLeft = "8px";
        delBtn.style.cursor = "pointer";
        delBtn.style.border = "none";
        delBtn.style.background = "transparent";
        delBtn.style.color = "red";
        delBtn.title = "Remove this item";

        
        delBtn.addEventListener("click", () => {
          calories[index].splice(foodIndex, 1); // remove 1 item
          updateTotal(); 
        });

        li.appendChild(delBtn);
        list.appendChild(li);
      });
    }
  });

  // Update overall total
  const total = calories.flat().reduce((sum, entry) => sum + entry.cal, 0);
  totalCaloriesDisplay.textContent = `${total} cal`;

  //saving to local storage
  localStorage.setItem("calorieData", JSON.stringify(calories));
}


//logging calories
function logCalories(index) {
  let food = prompt("Enter food item:");  
  let cal = parseFloat(prompt("Enter calories:"), 10);

  if (food && !isNaN(cal) && cal > 0) {
    calories[index].push({ food: food, cal: cal });
    updateTotal();
  } else {
    alert("Please enter a valid food and calorie number.");
  }
}

window.addEventListener("load", () => {
  const saved = localStorage.getItem("calorieData");
  if (saved) {
    calories = JSON.parse(saved);
    updateTotal();
  }
});


//log buttons
logButtons.forEach((btn, index) => {
    btn.addEventListener("click", () => logCalories(index));
});

//reset button
function resetCalories() {
  calories = [[], [], []];
  updateTotal();
  localStorage.removeItem("calorieData");
}


//call function
updateTotal();

//expose reset function globally
window.resetCalories = resetCalories;




