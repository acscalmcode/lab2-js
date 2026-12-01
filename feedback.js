//Select the feedback form

const form = document.getElementById("feedbackForm");

//Select the input field

const fullName = document.getElementById("fullname");
const email = document.getElementById("email");
const topic = document.getElementById("topic");
const comments = document.getElementById("comments");
const website = document.getElementById("website");

//Select the error message elemets

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const topicError = document.getElementById("topicError");
const commentsError = document.getElementById("commentserror");
const websiteError = document.getElementById("websiteError");


//Select the character counter

const counter =document.getElementById("counter");

//Select the success message
const successMessage = document.getElementById("successMessage");

//Test JavaScript connection
console.log("Feedback JavaScript is working");

function showFieldError(field,errorElement,message){
    field.classList.add("error");
    field.classList.remove("valid");
    errorElement.textContent=message;
}


function clearFieldError(field,errorElement) {
    field.classList.remove("error");
    field.classList.add("valid");
    errorElement.textContent="";
}

function validateFullName(){
    const name=fullName.value.trim();
    const namePattern= /^[\p{L}\p{M}\s'’-]+$/u;
    if (name.length<2){
        showFieldError(fullName,nameError,
            "Please enter at leaste 2 characters.");
             return false;
    }

else if (!namePattern.test(name)) {
showFieldError(fullName,nameError,
    "Please enter a valid name.");
    return false;
}
else{
    clearFieldError(fullName,nameError);
        return true;
    }

}

fullName.addEventListener("blur",validateFullName);
fullName.addEventListener("input",validateFullName);





function validateEmail(){
    const emailValue=email.value.trim();
    const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (emailValue===""){
    showFieldError(email,emailError,"Please enter your email address.");
    return false;
}

else if (!emailPattern.test(emailValue)){
    showFieldError(email,emailError,"Please enter a valid email address");
    return false;
}

else{
    clearFieldError(email,emailError);
    return true;
}
}

email.addEventListener("blur",validateEmail);
email.addEventListener("input",validateEmail);




function validateTopic(){
    const topicValue=topic.value;
    if ( topicValue===""){
        showFieldError(
            topic,topicError,
            "Please select a topic.");
            return false;
    }
    else{
        clearFieldError(topic,topicError);
        return true;
    }
}

topic.addEventListener("change",validateTopic);
topic.addEventListener("blur",validateTopic);

