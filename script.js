// ==============================
// Smart Travel Planner
// script.js - Part 1
// ==============================

// ---------- Elements ----------

const destination = document.getElementById("destination");
const country = document.getElementById("country");
const startDate = document.getElementById("startDate");
const endDate = document.getElementById("endDate");

const budget = document.getElementById("budget");
const transport = document.getElementById("transport");
const hotel = document.getElementById("hotel");
const food = document.getElementById("food");
const others = document.getElementById("others");

const totalBudget = document.getElementById("totalBudget");
const totalExpense = document.getElementById("totalExpense");
const remainingBudget = document.getElementById("remainingBudget");

const packingInput = document.getElementById("packingInput");
const addPacking = document.getElementById("addPacking");
const packingList = document.getElementById("packingList");

const itinerary = document.getElementById("itinerary");
const notes = document.getElementById("notes");

const saveBtn = document.getElementById("saveBtn");
const resetBtn = document.getElementById("resetBtn");
const printBtn = document.getElementById("printBtn");

const themeBtn = document.getElementById("themeBtn");

// ==============================
// Currency Formatter
// ==============================

function formatMoney(value){

    return Number(value).toLocaleString("en-IN",{

        style:"currency",

        currency:"INR",

        maximumFractionDigits:2

    });

}

// ==============================
// Budget Calculator
// ==============================

function calculateBudget(){

    const total =
    Number(budget.value) || 0;

    const expenses =

    (Number(transport.value) || 0)+
    (Number(hotel.value) || 0)+
    (Number(food.value) || 0)+
    (Number(others.value) || 0);

    const remaining = total-expenses;

    totalBudget.textContent =
    formatMoney(total);

    totalExpense.textContent =
    formatMoney(expenses);

    remainingBudget.textContent =
    formatMoney(remaining);

}

// ==============================
// Live Budget Update
// ==============================

budget.addEventListener("input",calculateBudget);
transport.addEventListener("input",calculateBudget);
hotel.addEventListener("input",calculateBudget);
food.addEventListener("input",calculateBudget);
others.addEventListener("input",calculateBudget);

// ==============================
// Packing List
// ==============================

addPacking.addEventListener("click",()=>{

    const item = packingInput.value.trim();

    if(item===""){

        alert("Enter an item.");

        return;

    }

    const li =
    document.createElement("li");

    li.innerHTML=`

        ${item}

        <button class="deleteBtn">

            ❌

        </button>

    `;

    packingList.appendChild(li);

    packingInput.value="";

});

// ==============================
// Delete Packing Item
// ==============================

packingList.addEventListener("click",(e)=>{

    if(e.target.classList.contains("deleteBtn")){

        e.target.parentElement.remove();

    }

});

// ==============================
// Smart Travel Planner
// script.js - Part 2
// ==============================

// ---------- Dark Mode ----------

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        themeBtn.textContent="☀️";

        localStorage.setItem("theme","dark");

    }else{

        themeBtn.textContent="🌙";

        localStorage.setItem("theme","light");

    }

});

// Load Theme

if(localStorage.getItem("theme")==="dark"){

    document.body.classList.add("dark");

    themeBtn.textContent="☀️";

}

// ==============================
// Save Trip
// ==============================

saveBtn.addEventListener("click",()=>{

    const trip={

        destination:destination.value,

        country:country.value,

        startDate:startDate.value,

        endDate:endDate.value,

        budget:budget.value,

        transport:transport.value,

        hotel:hotel.value,

        food:food.value,

        others:others.value,

        itinerary:itinerary.value,

        notes:notes.value,

        packing:packingList.innerHTML

    };

    localStorage.setItem(

        "travelPlanner",

        JSON.stringify(trip)

    );

    alert("Trip Saved Successfully!");

});

// ==============================
// Load Saved Trip
// ==============================

window.addEventListener("load",()=>{

    const saved=

    JSON.parse(

    localStorage.getItem("travelPlanner")

    );

    if(!saved) return;

    destination.value=saved.destination;

    country.value=saved.country;

    startDate.value=saved.startDate;

    endDate.value=saved.endDate;

    budget.value=saved.budget;

    transport.value=saved.transport;

    hotel.value=saved.hotel;

    food.value=saved.food;

    others.value=saved.others;

    itinerary.value=saved.itinerary;

    notes.value=saved.notes;

    packingList.innerHTML=saved.packing;

    calculateBudget();

});

// ==============================
// Reset
// ==============================

resetBtn.addEventListener("click",()=>{

    if(!confirm("Reset all trip details?")){

        return;

    }

    destination.value="";

    country.value="";

    startDate.value="";

    endDate.value="";

    budget.value="";

    transport.value="";

    hotel.value="";

    food.value="";

    others.value="";

    itinerary.value="";

    notes.value="";

    packingInput.value="";

    packingList.innerHTML="";

    totalBudget.textContent="₹0";

    totalExpense.textContent="₹0";

    remainingBudget.textContent="₹0";

    localStorage.removeItem("travelPlanner");

});

// ==============================
// Auto Save
// ==============================

const fields=[

destination,
country,
startDate,
endDate,
budget,
transport,
hotel,
food,
others,
itinerary,
notes

];


// ==============================
// Enter Key for Packing List
// ==============================

packingInput.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        e.preventDefault();

        addPacking.click();

    }

});

// ==============================
// Initial Budget Calculation
// ==============================

calculateBudget();

// ==============================
// Print Travel Report
// ==============================

printBtn.addEventListener("click", () => {

    const report = `
    <html>
    <head>
        <title>Travel Report</title>

        <style>

            body{
                font-family:Arial,sans-serif;
                padding:30px;
                line-height:1.8;
            }

            h1{
                text-align:center;
                color:#0d6efd;
            }

            h2{
                margin-top:25px;
                color:#198754;
            }

            table{
                width:100%;
                border-collapse:collapse;
                margin-top:10px;
            }

            table,th,td{
                border:1px solid #000;
            }

            th,td{
                padding:10px;
                text-align:left;
            }

        </style>

    </head>

    <body>

        <h1>Smart Travel Planner Report</h1>

        <h2>Trip Details</h2>

        <table>

            <tr><th>Destination</th><td>${destination.value}</td></tr>

            <tr><th>Country</th><td>${country.value}</td></tr>

            <tr><th>Start Date</th><td>${startDate.value}</td></tr>

            <tr><th>End Date</th><td>${endDate.value}</td></tr>

        </table>

        <h2>Budget Summary</h2>

        <table>

            <tr><th>Total Budget</th><td>${formatMoney(budget.value || 0)}</td></tr>

            <tr><th>Transport</th><td>${formatMoney(transport.value || 0)}</td></tr>

            <tr><th>Hotel</th><td>${formatMoney(hotel.value || 0)}</td></tr>

            <tr><th>Food</th><td>${formatMoney(food.value || 0)}</td></tr>

            <tr><th>Others</th><td>${formatMoney(others.value || 0)}</td></tr>

            <tr><th>Total Expenses</th><td>${totalExpense.textContent}</td></tr>

            <tr><th>Remaining Budget</th><td>${remainingBudget.textContent}</td></tr>

        </table>

        <h2>Daily Itinerary</h2>

        <p>${itinerary.value.replace(/\n/g,"<br>")}</p>

        <h2>Travel Notes</h2>

        <p>${notes.value.replace(/\n/g,"<br>")}</p>

    </body>

    </html>
    `;

    const printWindow = window.open("", "_blank");

    printWindow.document.write(report);

    printWindow.document.close();

    printWindow.focus();

    printWindow.print();

});