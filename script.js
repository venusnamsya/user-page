const profileForm = document.getElementById('profileForm');
const formCardElement = document.querySelector('.form-card'); 
const profileNameInput = document.getElementById('profileName');
const profileAgeInput = document.getElementById('profileAge');

const dashboardResults = document.getElementById('dashboardResults');
const dynamicGreeting = document.getElementById('Greeting');
const calculatedMonths = document.getElementById('calculatedMonths');
const gatekeeperModule = document.getElementById('gatekeeperModule');
const gatekeeperMessage = document.getElementById('gatekeeperMessage');
const iteratedQuotesContainer = document.getElementById('QuotesContainer');


const returnBtn = document.getElementById('return-btn');

function calculateAgeInMonths(ageInYears) {
    return ageInYears * 12;
}


function renderDashboard(name, age) {
   
    formCardElement.classList.add('hide-form');

    
     Greeting.textContent = `Welcome back, ${name}!`;

   
    const totalMonths = calculateAgeInMonths(age);
    calculatedMonths.textContent = `You have been alive for approximately ${totalMonths.toLocaleString()} months.`;

   
    gatekeeperModule.classList.remove('access-approved', 'access-denied');
    if (age >= 18) {
        getekeeperMessage = "Access Granted: You are old enough for specific adult content.";
        gatekeeperMessage.textContent = getekeeperMessage;
        gatekeeperModule.classList.add('access-approved');
    } else {
        getekeeperMessage = "Access Denied: You are too young for adult content.";
        gatekeeperMessage.textContent = getekeeperMessage;
        gatekeeperModule.classList.add('access-denied');
    }

    
    QuotesContainer.innerHTML = '';
    
    const quotes = [
        "Progress is made quietly by showing up every single day.",
        "The secret of getting ahead is simply getting started.",
        "Small daily improvements over time lead to stunning results.",
        "Don't practice until you get it right. Practice until you can't get it wrong.",
        "Great things are done by a series of small things brought together."
    ];

    
    for (let i = 0; i < 5; i++) {
        const quoteElement = document.createElement('p');
        quoteElement.className = 'quote-item';
        quoteElement.textContent = `[Quote #${i + 1}] ${quotes[i]}`;
        QuotesContainer.appendChild(quoteElement);
    }

    
    dashboardResults.classList.remove('hidden-element');
}


profileForm.addEventListener('submit', function(event) {
    event.preventDefault(); 
    const enteredName = profileNameInput.value.trim();
    const enteredAge = parseInt(profileAgeInput.value, 10);

    localStorage.setItem('storedUserName', enteredName);
    localStorage.setItem('storedUserAge', enteredAge);

    renderDashboard(enteredName, enteredAge);
});


if (returnBtn) {
    returnBtn.addEventListener('click', () => {
        
        localStorage.removeItem('storedUserName');
        localStorage.removeItem('storedUserAge');


        profileForm.reset();

        
        dashboardResults.classList.add('hidden-element');
        formCardElement.classList.remove('hide-form');
    });
}


window.addEventListener('DOMContentLoaded', () => {
    const savedName = localStorage.getItem('storedUserName');
    const savedAge = localStorage.getItem('storedUserAge');

    if (savedName && savedAge) {
        profileNameInput.value = savedName;
        profileAgeInput.value = savedAge;
        renderDashboard(savedName, parseInt(savedAge, 10));
    }
});