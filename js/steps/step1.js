import { renderStep2 } from "./step2.js";

export function renderStep1() {


document.getElementById("app").innerHTML = `

<div class="container">
  <div class="brand-header">
    <div class="brand-logo">
        <svg width="14" height="14" viewBox="0 0 24 24">
            <path d="M6 18L12 6L18 18H15.5L12 11L8.5 18H6Z" fill="white"/>
        </svg>
    </div>

    <span class="brand-name">Acme</span>
</div>

   

    <div class="stepper">


        <div class="step active">
            <span>1</span>
            <p>Step 1</p>
        </div>

        <div class="line"></div>

        <div class="step">
            <span>2</span>
            <p>Step 2</p>
        </div>

        <div class="line"></div>

        <div class="step">
            <span>3</span>
            <p>Step 3</p>
        </div>

    </div>

    <div class="card">

        <h2>Create Your Account</h2>

        <p class="subtitle">
            Let's start with some basic information.
        </p>
<div class="card">
    <div class="inner-card">
        <form id="step1Form">


<div class="form-row">

    <div class="form-group">
        <label>Full Name</label>

        <div class="input-box">
            <i class="fa-regular fa-user"></i>
            <input type="text" id="name" placeholder="Enter your full name">
        </div>

        <small class="error" id="nameError"></small>
    </div>

    <div class="form-group">
        <label>Username</label>

        <div class="input-box">
            <i class="fa-solid fa-at"></i>
            <input type="text" id="username" placeholder="Enter your username">
        </div>

        <small class="error" id="usernameError"></small>
    </div>

</div>

<div class="form-row">

    <div class="form-group">
        <label>Email Address</label>

        <div class="input-box">
            <i class="fa-regular fa-envelope"></i>
            <input type="email" id="email" placeholder="Enter your email">
        </div>

        <small class="error" id="emailError"></small>
    </div>

    <div class="form-group">
        <label>Mobile Number (India)</label>

        <div class="input-box">
            <i class="fa-solid fa-phone"></i>
            <input type="tel" id="mobile" maxlength="10"
                   placeholder="Enter mobile number">
        </div>

        <small class="error" id="mobileError"></small>
    </div>

</div>

            <button type="submit" class="next">
                Next →
            </button>

        </form>

    </div>

</div>
   </div>
</div>

`;
const oldData = JSON.parse(localStorage.getItem("registrationData"));

if(oldData){

    document.getElementById("name").value = oldData.name || "";

    document.getElementById("username").value = oldData.username || "";

    document.getElementById("email").value = oldData.email || "";

    document.getElementById("mobile").value = oldData.mobile || "";

}

const form = document.getElementById("step1Form");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const mobileRegex = /^[6-9]\d{9}$/;



document.getElementById("name").addEventListener("input", function () {
    document.getElementById("nameError").textContent =
        this.value.trim() ? "" : "Name is required";
});

document.getElementById("username").addEventListener("input", function () {
    document.getElementById("usernameError").textContent =
        this.value.trim() ? "" : "Username is required";
});

document.getElementById("email").addEventListener("input", function () {

    if (this.value.trim() === "") {
        document.getElementById("emailError").textContent = "Email is required";
    } else if (!emailRegex.test(this.value.trim())) {
        document.getElementById("emailError").textContent = "Enter a valid email";
    } else {
        document.getElementById("emailError").textContent = "";
    }

});

document.getElementById("mobile").addEventListener("input", function () {

    if (this.value.trim() === "") {
        document.getElementById("mobileError").textContent = "Mobile number is required";
    } else if (!mobileRegex.test(this.value.trim())) {
        document.getElementById("mobileError").textContent =
            "Enter a valid 10 digit mobile number";
    } else {
        document.getElementById("mobileError").textContent = "";
    }

});

// ---------- Submit Validation ----------

form.addEventListener("submit", function (e) {

    e.preventDefault();

    let valid = true;

    const name = document.getElementById("name").value.trim();
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();

    document.querySelectorAll(".error").forEach(error => {
        error.textContent = "";
    });

    if (name === "") {
        document.getElementById("nameError").textContent = "Name is required";
        valid = false;
    }

    if (username === "") {
        document.getElementById("usernameError").textContent = "Username is required";
        valid = false;
    }

    if (email === "") {
        document.getElementById("emailError").textContent = "Email is required";
        valid = false;
    } else if (!emailRegex.test(email)) {
        document.getElementById("emailError").textContent = "Enter a valid email";
        valid = false;
    }

    if (mobile === "") {
        document.getElementById("mobileError").textContent = "Mobile number is required";
        valid = false;
    } else if (!mobileRegex.test(mobile)) {
        document.getElementById("mobileError").textContent =
            "Enter a valid 10 digit mobile number";
        valid = false;
    }

    if (!valid) return;

    const data = {
        name,
        username,
        email,
        mobile
    };

    localStorage.setItem("registrationData", JSON.stringify(data));

    renderStep2();

});
}