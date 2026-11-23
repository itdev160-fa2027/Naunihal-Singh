const QUOTE_API = "https://dummyjson.com/quotes/random";

const getQuoteButton = document.getElementById("getQuoteBtn");
const retryButton= document.getElementById("retryBtn");
const loadingIndicator = document.getElementById("loading-indicator");
const errorDisplay = document.getElementById("error-display");
const errormessage = document.getElementById("errorMessage") ;
const quoteContainer = document.getElementById("quoteContainer");

function showLoading(isLoading)
{
    if(isLoading)
    {
        loadingIndicator.classList.remove("hidden");
    }
    else{
        loadingIndicator.classList.add("hidden");
    }
    getQuoteButton.disabled = isLoading;
}

function showError(message){
    errormessage.textContent = message;
    errorDisplay.classList.remove("hidden");
}

function hideError(){
    errorDisplay.classList.add("hidden");
}

async function fetchQuote(){
    try{
        showLoading(true);
        hideError();

        console.log("Fetching random quote....");
        const response = await fetch(QUOTE_API);
        
        if(!response.ok){
            throw new Error (`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log("Fetched quote data:", data);
        return data;
    }
    catch(error){
        console.log("Error fetching quote:", error);
        showError('Failed to fetch quote: ${error.message}');
        return null;
    }
    finally{
        showLoading(false);
    }
}

// function to create a card using data from API call
function displayQuote({quote,author}){
    
    console.log(`display function started`);

    const card = document.createElement("div");
    card.className ="quote-card";

    // set quote using textContent since it is not coming from us 
    const quoteText = document.createElement("p");
    quoteText.className = "quote-text";
    quoteText.textContent = quote;

    const quoteAuthor = document.createElement("p");
    quoteAuthor.className = "quote-author";
    quoteAuthor.textContent = `\u2014 ${author}`;

    card.appendChild(quoteText);
    card.appendChild(quoteAuthor);

    quoteContainer.innerHTML = "";
    quoteContainer.appendChild(card);

    console.log(`Displayed quote by author ${author}`);
}

// function that calls fetchQuote function for new quote or to retry
async function getNewQuote(){
    
    const quote = await fetchQuote();
    if(quote)
        {
            displayQuote(quote);
        } 
}

// adding event listener
getQuoteButton.addEventListener("click", getNewQuote);
retryButton.addEventListener("click", getNewQuote);

console.log(`Quote generator application loaded successfully!!`);