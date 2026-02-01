function calculateBMI(){
  const height = document.getElementById("height").value / 100;
  const weight = document.getElementById("weight").value;

  if(!height || !weight){
    alert("Enter height and weight");
    return;
  }

  const bmi = (weight / (height * height)).toFixed(2);
  const box = document.getElementById("resultBox");

  let category = "";
  let color = "";

  if(bmi < 18.5){
    category = "Underweight";
    color = "#f39c12";
  } else if(bmi >= 18.5 && bmi < 25){
    category = "Normal Weight";
    color = "#27ae60";
  } else {
    category = "Overweight";
    color = "#e74c3c";
  }

  box.style.display = "block";
  box.style.background = color;
  box.innerHTML = `BMI: ${bmi} <br> Category: ${category}`;
}

function resetBMI(){
  document.getElementById("height").value = "";
  document.getElementById("weight").value = "";
  const box = document.getElementById("resultBox");
  box.style.display = "none";
}
