// Form Validation Script
document.getElementById('submitBtn').onclick = function() {
    let errorList = document.getElementById('errorList');
    let errorBox = document.getElementById('errorBox');
    
    errorList.innerHTML = "";
    let errors = [];

    let nameRegex = /^[a-zA-Z\s]{3,30}$/;
    let nameValue = document.getElementById('name').value;
    if (!nameRegex.test(nameValue)) {
        errors.push("Name: Use 3-30 letters only.");
    }

    let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    let emailValue = document.getElementById('email').value;
    if (!emailRegex.test(emailValue)) {
        errors.push("Email: Enter a valid email (e.g., name@mail.com).");
    }

    let passRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
    let passValue = document.getElementById('pass').value;
    if (!passRegex.test(passValue)) {
        errors.push("Password: Min 8 chars, 1 uppercase, 1 number.");
    }

    let gender = document.querySelector('input[name="gender"]:checked');
    if (!gender) {
        errors.push("Gender: Please select one.");
    }

    let sports = document.querySelectorAll('input[name="sport"]:checked');
    if (sports.length < 2) {
        errors.push("Sports: Select at least two.");
    }

    if (document.getElementById('country').value === "") {
        errors.push("Country: Please select a country.");
    }

    if (errors.length > 0) {
        errorBox.style.display = "block";
        errors.forEach(function(msg) {
            let li = document.createElement('li');
            li.textContent = msg;
            errorList.appendChild(li);
        });
    } else {
        errorBox.style.display = "none";
        alert("Success! All inputs are valid.");
    }
}

// Traffic Light Script
let red = document.getElementById('redLight');
let yellow = document.getElementById('yellowLight');
let green = document.getElementById('greenLight');
let msg = document.getElementById('msg');

let currentState = 0;

function resetLights() {
    red.style.backgroundColor = "#ddd";
    yellow.style.backgroundColor = "#ddd";
    green.style.backgroundColor = "#ddd";
}

function updateTrafficLight() {
    resetLights();

    if (currentState === 0) {
        red.style.backgroundColor = "red";
        msg.innerText = "Stop";
        msg.style.color = "red";
        currentState = 1;
    } 
    else if (currentState === 1) {
        yellow.style.backgroundColor = "yellow";
        msg.innerText = "Steady";
        msg.style.color = "yellow";
        currentState = 2;
    } 
    else if (currentState === 2) {
        green.style.backgroundColor = "green";
        msg.innerText = "Go";
        msg.style.color = "green";
        currentState = 0;
    }
}

updateTrafficLight();

setInterval(updateTrafficLight, 1000);