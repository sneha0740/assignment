
import { renderStep2 } from "./step2.js";

export function renderStep3() {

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

<div class="step completed">
<span>✓</span>
<p>Step 2</p>
</div>

<div class="line active"></div>

<div class="step active">
<span>3</span>
<p>Step 3</p>
</div>

</div>


<div class="card about-card">


<h2>About You</h2>

<p class="subtitle">
Tell us more about yourself and upload documents.
</p>




<div class="form-group">

<label>About Yourself</label>

<textarea
id="about"
maxlength="500"
placeholder="Write something about yourself..."></textarea>

<small class="error" id="aboutError"></small>

</div>



<div class="form-group">

<label>Upload Latest Passport Size Image</label>

<label class="upload-box">

<input
type="file"
id="passport"
accept=".png,.jpg,.jpeg"
hidden>


<div class="upload-content">

<div class="upload-icon">
    <i class="fa-solid fa-cloud-arrow-up"></i>
</div>


<p>
Click to upload or drag and drop
</p>

<small>
PNG, JPG, JPEG (Max 2MB)
</small>


<div class="file-name" id="passportFile">
No file selected
</div>


</div>

</label>


<small class="error" id="passportError"></small>

</div>








<div class="form-group">


<label>
Upload Qualification / Degree Documents
</label>


<p class="upload-subtitle">
Upload PDF or DOC/DOCX only
</p>



<div id="documentContainer">



<div class="document-row">

<input
type="text"
class="document-name"
placeholder="e.g. 10th Marksheet">


<input
type="file"
class="document-file"
accept=".pdf,.doc,.docx">


<button
type="button"
class="delete-btn">
🗑
</button>


<small class="error"></small>

</div>





<div class="document-row">

<input
type="text"
class="document-name"
placeholder="e.g. 12th Marksheet">


<input
type="file"
class="document-file"
accept=".pdf,.doc,.docx">


<button
type="button"
class="delete-btn">
🗑
</button>


<small class="error"></small>

</div>





<div class="document-row">

<input
type="text"
class="document-name"
placeholder="e.g. Graduation Degree">


<input
type="file"
class="document-file"
accept=".pdf,.doc,.docx">


<button
type="button"
class="delete-btn">
🗑
</button>


<small class="error"></small>

</div>


</div>




<button
type="button"
id="addDocument"
class="add-document">

+ Add More Document

</button>



</div>





<div class="btns">


<button
id="backBtn"
class="back-btn">

← Back

</button>



<button
id="submitBtn"
class="next-btn">

Submit

</button>


</div>



</div>

</div>

`;






document
.getElementById("about")
.addEventListener("input",function(){

if(this.value.trim() !== ""){

document.getElementById("aboutError").innerHTML="";

}

});








document
.getElementById("passport")
.addEventListener("change",function(){


if(this.files.length){


document.getElementById("passportFile").innerHTML =
this.files[0].name;


document.getElementById("passportError").innerHTML="";


}


});







const container =
document.getElementById("documentContainer");



document
.getElementById("addDocument")
.addEventListener("click",()=>{


const row=document.createElement("div");


row.className="document-row";


row.innerHTML=`


<input
type="text"
class="document-name"
placeholder="Document Name">


<input
type="file"
class="document-file"
accept=".pdf,.doc,.docx">


<button
type="button"
class="delete-btn">

🗑

</button>


<small class="error"></small>


`;



container.appendChild(row);


});


container.addEventListener("click",(e)=>{


if(e.target.classList.contains("delete-btn")){


e.target.parentElement.remove();


}


});








container.addEventListener("input",(e)=>{


if(e.target.classList.contains("document-name")){


let error =
e.target.closest(".document-row")
.querySelector(".error");


error.innerHTML="";


}


});





container.addEventListener("change",(e)=>{


if(e.target.classList.contains("document-file")){


let error =
e.target.closest(".document-row")
.querySelector(".error");


error.innerHTML="";


}


});












document
.getElementById("submitBtn")
.addEventListener("click",()=>{


let valid=true;



document
.querySelectorAll(".error")
.forEach(e=>{

e.innerHTML="";

});



const about =
document.getElementById("about")
.value.trim();



const passport =
document.getElementById("passport")
.files[0];






if(about===""){


document.getElementById("aboutError").innerHTML =
"Please enter about yourself";


valid=false;


}






if(!passport){


document.getElementById("passportError").innerHTML =
"Please upload passport image";


valid=false;


}






let documents=[];



document
.querySelectorAll(".document-row")
.forEach(row=>{


let name =
row.querySelector(".document-name")
.value.trim();



let file =
row.querySelector(".document-file")
.files[0];



let error =
row.querySelector(".error");



if(name==="" && !file){


error.innerHTML =
"Document is required";


valid=false;


}



else if(name!=="" && !file){


error.innerHTML =
"Select document file";


valid=false;


}



else if(name==="" && file){


error.innerHTML =
"Enter document name";


valid=false;


}





documents.push({

name,

file:file ? file.name : ""

});



});





if(!valid)
return;




const finalData={


basicInfo:
JSON.parse(localStorage.getItem("registrationData")),


qualification:
JSON.parse(localStorage.getItem("qualificationData")),


about,


passport:passport.name,


documents


};



localStorage.setItem(
"finalData",
JSON.stringify(finalData)
);



alert("Registration Completed Successfully");



});
document
.getElementById("backBtn")
.addEventListener("click",()=>{


renderStep2();


});



}