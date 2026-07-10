
import { renderStep1 } from "./step1.js";
import { renderStep3 } from "./step3.js";
export function renderStep2() {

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

            <div class="step completed">
                <span>✓</span>
                <p>Step 1</p>
            </div>

            <div class="line active"></div>

            <div class="step active">
                <span>2</span>
                <p>Step 2</p>
            </div>

            <div class="line"></div>

            <div class="step">
                <span>3</span>
                <p>Step 3</p>
            </div>

        </div>

        <div class="card qualification-card">

            <div class="top-border"></div>

            <h2>Qualification Details</h2>

            <p class="subtitle">
                Please provide your educational qualifications.
            </p>

            <div class="qualification-box">

                <div class="qualification-header" id="qualificationHeader">

                    <div class="left">
                        <div class="icon">🎓</div>
                        <h3>Last Qualification</h3>
                    </div>

                    <span class="arrow" id="arrow">&#9662;</span>

                </div>

                <div class="qualification-body" id="qualificationBody">

                    <div class="qualification-form-row">

                        <div class="qualification-form-group">

                            <label for="qualificationName">Qualification Name</label>

                            <input
                                type="text"
                                id="qualificationName"
                                placeholder="Enter qualification">

                            <small class="qualification-error" id="qualificationNameError"></small>

                        </div>

                        <div class="qualification-form-group">

                            <label for="passingYear">Year of Passing</label>

                            <select id="passingYear">
                                <option value="">Select Year</option>
                            </select>

                            <small class="qualification-error" id="passingYearError"></small>

                        </div>

                        <div class="qualification-form-group">

                            <label for="college">College / University</label>

                            <input
                                type="text"
                                id="college"
                                placeholder="Enter institute name">

                            <small class="qualification-error" id="collegeError"></small>

                        </div>

                    </div>
  <!-- Any Extra Qualification -->

<div class="qualification-box">

    <div class="qualification-header">
        <div class="left">
            <div class="icon">🏅</div>
            <h3>Any Extra Qualification</h3>
        </div>
        <span class="arrow">&#9662;</span>
    </div>

    <div class="qualification-body">

        <div class="qualification-form-row">

            <div class="qualification-form-group">
                <label>Qualification Name</label>

                <input
                    type="text"
                    id="extraQualification"
                    placeholder="Enter qualification">

                <small class="qualification-error" id="extraQualificationError"></small>

            </div>

            <div class="qualification-form-group">

                <label>Year of Passing</label>

                <select id="extraPassingYear">
                    <option value="">Select Year</option>
                </select>

                <small class="qualification-error" id="extraPassingYearError"></small>

            </div>

            <div class="qualification-form-group">

                <label>College / University</label>

                <input
                    type="text"
                    id="extraCollege"
                    placeholder="Enter institute name">

                <small class="qualification-error" id="extraCollegeError"></small>

            </div>

        </div>

    </div>

</div>


<!-- Senior Secondary -->

<div class="qualification-box">

    <div class="qualification-header">
        <div class="left">
            <div class="icon">📖</div>
            <h3>Senior Secondary</h3>
        </div>
        <span class="arrow">&#9662;</span>
    </div>

    <div class="qualification-body">

        <div class="qualification-form-row">

            <div class="qualification-form-group">

                <label>Qualification Name</label>

                <input
                    type="text"
                    id="seniorQualification"
                    placeholder="Enter qualification">

                <small class="qualification-error" id="seniorQualificationError"></small>

            </div>

            <div class="qualification-form-group">

                <label>Year of Passing</label>

                <select id="seniorPassingYear">
                    <option value="">Select Year</option>
                </select>

                <small class="qualification-error" id="seniorPassingYearError"></small>

            </div>

            <div class="qualification-form-group">

                <label>College / University</label>

                <input
                    type="text"
                    id="seniorCollege"
                    placeholder="Enter institute name">

                <small class="qualification-error" id="seniorCollegeError"></small>

            </div>

        </div>

    </div>

</div>


<!-- Secondary -->

<div class="qualification-box">

    <div class="qualification-header">
        <div class="left">
            <div class="icon">📘</div>
            <h3>Secondary</h3>
        </div>
        <span class="arrow">&#9662;</span>
    </div>

    <div class="qualification-body">

        <div class="qualification-form-row">

            <div class="qualification-form-group">

                <label>Qualification Name</label>

                <input
                    type="text"
                    id="secondaryQualification"
                    placeholder="Enter qualification">

                <small class="qualification-error" id="secondaryQualificationError"></small>

            </div>

            <div class="qualification-form-group">

                <label>Year of Passing</label>

                <select id="secondaryPassingYear">
                    <option value="">Select Year</option>
                </select>

                <small class="qualification-error" id="secondaryPassingYearError"></small>

            </div>

            <div class="qualification-form-group">

                <label>College / University</label>

                <input
                    type="text"
                    id="secondaryCollege"
                    placeholder="Enter institute name">

                <small class="qualification-error" id="secondaryCollegeError"></small>

            </div>

        </div>

    </div>

</div>

<!-- Buttons -->

<div style="display:flex;justify-content:space-between;margin-top:30px;">

   <button type="button" id="backBtn" class="back-btn">
    ← Back
</button>

    <button class="next-btn">Next →</button>

</div>

                </div>

            </div>

        </div>

    </div>

    `;
    
   document.querySelector(".next-btn").addEventListener("click", function (e) {

    e.preventDefault();

    let valid = true;

    document.querySelectorAll(".qualification-error").forEach(error => {
        error.textContent = "";
    });

    const fields = [

       
        { id: "qualificationName", error: "qualificationNameError", msg: "Qualification is required" },
        { id: "passingYear", error: "passingYearError", msg: "Select passing year" },
        { id: "college", error: "collegeError", msg: "College / University is required" },

       
        { id: "extraQualification", error: "extraQualificationError", msg: "Qualification is required" },
        { id: "extraPassingYear", error: "extraPassingYearError", msg: "Select passing year" },
        { id: "extraCollege", error: "extraCollegeError", msg: "College / University is required" },

        
        { id: "seniorQualification", error: "seniorQualificationError", msg: "Qualification is required" },
        { id: "seniorPassingYear", error: "seniorPassingYearError", msg: "Select passing year" },
        { id: "seniorCollege", error: "seniorCollegeError", msg: "College / University is required" },

       
        { id: "secondaryQualification", error: "secondaryQualificationError", msg: "Qualification is required" },
        { id: "secondaryPassingYear", error: "secondaryPassingYearError", msg: "Select passing year" },
        { id: "secondaryCollege", error: "secondaryCollegeError", msg: "College / University is required" }

    ];

    fields.forEach(field => {

        const input = document.getElementById(field.id);

        if (!input.value.trim()) {
            document.getElementById(field.error).textContent = field.msg;
            valid = false;
        }

    });

    if (!valid) return;

    const data = {

        qualificationName: document.getElementById("qualificationName").value,
        passingYear: document.getElementById("passingYear").value,
        college: document.getElementById("college").value,

        extraQualification: document.getElementById("extraQualification").value,
        extraPassingYear: document.getElementById("extraPassingYear").value,
        extraCollege: document.getElementById("extraCollege").value,

        seniorQualification: document.getElementById("seniorQualification").value,
        seniorPassingYear: document.getElementById("seniorPassingYear").value,
        seniorCollege: document.getElementById("seniorCollege").value,

        secondaryQualification: document.getElementById("secondaryQualification").value,
        secondaryPassingYear: document.getElementById("secondaryPassingYear").value,
        secondaryCollege: document.getElementById("secondaryCollege").value

    };

    localStorage.setItem(
        "qualificationData",
        JSON.stringify(data)
    );

    renderStep3();

});

    // Dynamic Year
   const yearSelects = [
    "passingYear",
    "extraPassingYear",
    "seniorPassingYear",
    "secondaryPassingYear"
];

const currentYear = new Date().getFullYear();

yearSelects.forEach(id => {

    const select = document.getElementById(id);

    for (let year = currentYear; year >= 1950; year--) {

        select.innerHTML += `<option value="${year}">${year}</option>`;

    }

});
const oldQualification = JSON.parse(localStorage.getItem("qualificationData"));

if(oldQualification){

document.getElementById("qualificationName").value = oldQualification.qualificationName || "";
document.getElementById("passingYear").value = oldQualification.passingYear || "";
document.getElementById("college").value = oldQualification.college || "";

document.getElementById("extraQualification").value = oldQualification.extraQualification || "";
document.getElementById("extraPassingYear").value = oldQualification.extraPassingYear || "";
document.getElementById("extraCollege").value = oldQualification.extraCollege || "";

document.getElementById("seniorQualification").value = oldQualification.seniorQualification || "";
document.getElementById("seniorPassingYear").value = oldQualification.seniorPassingYear || "";
document.getElementById("seniorCollege").value = oldQualification.seniorCollege || "";

document.getElementById("secondaryQualification").value = oldQualification.secondaryQualification || "";
document.getElementById("secondaryPassingYear").value = oldQualification.secondaryPassingYear || "";
document.getElementById("secondaryCollege").value = oldQualification.secondaryCollege || "";

}
    // Accordion
    const header = document.getElementById("qualificationHeader");
    const body = document.getElementById("qualificationBody");
    const arrow = document.getElementById("arrow");

    header.addEventListener("click", () => {

        body.classList.toggle("active");

        arrow.innerHTML = body.classList.contains("active")
            ? "&#9652;"
            : "&#9662;";

    });
document.getElementById("backBtn").addEventListener("click", () => {
    renderStep1();
});


const step2Fields = [

    {
        id:"qualificationName",
        error:"qualificationNameError"
    },
    {
        id:"passingYear",
        error:"passingYearError"
    },
    {
        id:"college",
        error:"collegeError"
    },

    {
        id:"extraQualification",
        error:"extraQualificationError"
    },
    {
        id:"extraPassingYear",
        error:"extraPassingYearError"
    },
    {
        id:"extraCollege",
        error:"extraCollegeError"
    },

    {
        id:"seniorQualification",
        error:"seniorQualificationError"
    },
    {
        id:"seniorPassingYear",
        error:"seniorPassingYearError"
    },
    {
        id:"seniorCollege",
        error:"seniorCollegeError"
    },

    {
        id:"secondaryQualification",
        error:"secondaryQualificationError"
    },
    {
        id:"secondaryPassingYear",
        error:"secondaryPassingYearError"
    },
    {
        id:"secondaryCollege",
        error:"secondaryCollegeError"
    }

];


step2Fields.forEach(field=>{

    const input = document.getElementById(field.id);

    input.addEventListener("input",()=>{

        if(input.value.trim() !== ""){

            document.getElementById(field.error).innerHTML = "";

        }

    });


    input.addEventListener("change",()=>{

        if(input.value.trim() !== ""){

            document.getElementById(field.error).innerHTML = "";

        }

    });

});
}