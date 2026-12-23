const bill =prompt("Enter the bill amount:");
const persons = prompt("Enter the number of persons:");
const service = prompt("Enter the service percentage ");



// step 2

console.log("Before Conversion");
console.log("Bill Amount: " + bill);
console.log("Number of Persons: " + persons);
console.log("Service Percentage: " + service);


// ==============================================
const billnumber =Number(bill);
const personsnumber =Number(persons);
const servicenumber =Number(service);   


console.log("After Conversion");
console.log("Bill Amount: " + billnumber);
console.log("Number of Persons: " + personsnumber);
console.log("Service Percentage: " + servicenumber);


// step3=================================================
const serviceAmount = (billnumber * servicenumber) / 100;
console.log("Service Amount: " + serviceAmount);

// step4

const grandTotal = billnumber + serviceAmount;
console.log("Grand Total: " + grandTotal);

const amountPerPerson = grandTotal / personsnumber;
console.log("Amount Per Person: " + amountPerPerson);


// step5=========================================

// document.write(`
//     <div class="container">
//         <h1>Bill Calculator</h1>
//         <p>Bill Amount: ${billnumber}</p>
//         <p>Number of Persons: ${personsnumber}</p>
//         <p>Service Percentage: ${servicenumber}%</p>
//         <p>Service Amount: ${serviceAmount}$</p>
//         <p>Grand Total: ${grandTotal}$</p>
//         <p>Amount Per Person: ${amountPerPerson}$</p>
//     </div>

//     `)












document.write(`
    <div class="container">

        <div class="header">
            <div class="logo">B.</div>
            <span class="tag">SMART CALCULATOR</span>
        </div>

        <div class="heading">
            <span class="welcome">LET'S SPLIT IT!</span>
            <h1>Bill Calculator<span>.</span></h1>
            <p>Simple bills, happier moments.</p>
        </div>

        <div class="details">

            <div class="result-item">
                <span>Bill Amount</span>
                <strong>${billnumber}$</strong>
            </div>

            <div class="result-item">
                <span>Persons</span>
                <strong>${personsnumber}</strong>
            </div>

            <div class="result-item">
                <span>Service</span>
                <strong>${servicenumber}%</strong>
            </div>

            <div class="result-item">
                <span>Service Amount</span>
                <strong>${serviceAmount.toFixed(2)}$</strong>
            </div>

        </div>

        <div class="grand-total">
            <span>GRAND TOTAL</span>
            <h2>${grandTotal.toFixed(2)}$</h2>
        </div>

        <div class="final-result">
            <div>
                <span>EVERYONE PAYS</span>
                <h2>${amountPerPerson.toFixed(2)}$</h2>
            </div>
            <div class="arrow">↗</div>
        </div>

        <div class="footer">
            Made for better moments <span>♥</span>
        </div>

    </div>
`);
