//Select the feedback form

const form = document.getElementById("feedbackform");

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
const commentsError = document.getElementById("commentsError");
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










function validateComments(){
    const commentsValue = comments.value.trim();

    if (commentsValue.length<15){
        showFieldError(
            comments,
            commentsError,
            "Please enter at least 15 characters.");
            return false;
        
    }
    else{
        clearFieldError(comments,commentsError);
        return true;
    }
}


comments.addEventListener("input",validateComments);
comments.addEventListener("blur",validateComments);







function validateWebsite(){
    const websiteValue=website.value.trim();
    if(websiteValue==""){
        clearFieldError(website,websiteError);
        website.classList.remove("valid")
        return true;
    }
    else if (!website.checkValidity()){
        showFieldError(
            website,
            websiteError,
            "Please enter a valid website URL.")
            return false;
    }
    else{
        clearFieldError(website,websiteError);
        return true;
    }
}

website.addEventListener("input",validateWebsite);
website.addEventListener("blur",validateWebsite);


function updateCharacterCounter(){
    const characterCount=comments.value.length;
    counter.textContent=characterCount+"characters - minimum 15 required";

    if (characterCount<15){
        counter.classList.remove("enough");
    }

    else{
        counter.classList.add("enough");
    }
}

comments.addEventListener("input",updateCharacterCounter);



form.addEventListener("submit",function(event){
    
    
    //stop the page from refreshing
    event.preventDefault();

    //Validate all five fields
    const isNameValid = validateFullName();
    const isEmailValid = validateEmail();
    const isTopicValid = validateTopic();
    const areCommentValid = validateComments();
    const isWebsiteValid = validateWebsite();

    //Check whether all fields are valid
if (
    isNameValid &&
    isEmailValid &&
    isTopicValid &&
    areCommentValid &&
    isWebsiteValid 
   ) 
{
    successMessage.textContent= "Thanks for your feedback," +fullName.value.trim()+"!";

    setTimeout(function(){
        successMessage.textContent ="";
    },4000);


}
 else{
    successMessage.textContent="";
 }
 });



function resetForm(){

    //Clear all error message
    nameError.textContent = "";
    emailError.textContent = "";
    topicError.textContent = "";
    commentsError.textContent = "";
    websiteError.textContent = "";


// Remove red and green borders
    fullName.classList.remove("error","valid");
    email.classList.remove("error","valid");
    topic.classList.remove("error","valid");
    comments.classList.remove("error","valid");
    website.classList.remove("error", "valid");

// Clear success message
successMessage.textContent = "";

//Reset character counter
counter.textContent = "0 characters - minimum 15 reguired";
counter.classList.remove("enough");

}

form.addEventListener("reset",function(){
    setTimeout(resetForm,0);

});
