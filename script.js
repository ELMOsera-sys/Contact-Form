const form = document.querySelector('form');
const firstName = document.getElementById('first-name');
const lastName = document.getElementById('last-name');
const email = document.getElementById('email');
const generalEnquiry = document.getElementById('general-enquiry');
const supportRequest = document.getElementById('support-request');
const message = document.getElementById('message');
const consent = document.getElementById('consent');
const button = document.querySelector('button');
const validationMessage = document.querySelector('.validation-message');

const textInputs = [firstName, lastName, message];

form.addEventListener('submit', (e) => {
  e.preventDefault();
    textInputs.forEach(input => {
        if (input.value.trim() === '') {
            input.style.borderColor = 'red';
            input.setCustomValidity('This field cannot be empty');
        }else {
            input.style.borderColor = '';
            input.setCustomValidity('');
        }
    });
    if (email.value.trim() === '') {
        email.style.borderColor = 'red';
        email.setCustomValidity('please enter a valid email address');
    }else {
        email.style.borderColor = '';
        email.setCustomValidity('');
    }
    if(generalEnquiry.checked === false && supportRequest.checked === false){
        generalEnquiry.setCustomValidity('Please select a query type');
    }else{
        generalEnquiry.setCustomValidity('');
    }
    if (!consent.checked){
        consent.setCustomValidity('to submit this form, you must give your consent');
    }else{
        consent.setCustomValidity('');
    }
    form.reportValidity();
    if (form.checkValidity()) {
  validationMessage.style.display = 'block';
  setTimeout(() => validationMessage.style.display = 'none', 5000);
  form.reset();
}
});