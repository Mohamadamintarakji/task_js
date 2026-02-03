function getGrade() {
  let urScore = +prompt("Enter Your Score :");
  let goodAttenced = confirm("Have a good attenced :");
  if (goodAttenced == true) {
    console.log("You Have Bonus 3 Point +" + urScore);
    urScore += 3;
    console.log("Score After Bonus " + urScore);
  }

  if (urScore > 0 && urScore < 50) {
    console.log("Failed'F' " + urScore);
  } else if (urScore > 50 && urScore < 60) {
    console.log("Pass'D' " + urScore);
  } else if (urScore > 60 && urScore < 70) {
    console.log("Pass'C' " + urScore);
  } else if (urScore > 70 && urScore < 85) {
    console.log("Pass'B' " + urScore);
  } else if (urScore > 85 && urScore < 100) {
    console.log("Pass'A' " + urScore);
  }
}

function mobileRecharge() {
  let amountCharge = +prompt("Enter Amount Of Charge");
  console.log("Total Amount :" + amountCharge);
  let amountChargeFee = amountCharge * (2 / 100);
  amountCharge += amountChargeFee;
  console.log("With FEE 2% :" + amountCharge);
  let vat = amountCharge * (14 / 100);
  console.log("VAT 14% :" + vat);
  amountCharge += vat;


  console.log("Your Total Cost With VAT  " + amountCharge);
}

function fuelCost(){
    let litres=+prompt("Enter Amount Of Litres");
    let cost=litres*12;
    let discount=confirm("Will Pay Cash ?");
    if(discount==true){
        let discountCost=cost*(5/100);
        cost =cost-discountCost;
        console.log("Your Total Cost With Discount : "+cost);
    }
    let vat=cost*(14/100);
    cost=vat+cost;

    console.log("Your Total Cost With Credit Card : "+cost);
}

function currencyExchange(){
    let udstAmount=+prompt("Enter Amount of USDT");
    let total=udstAmount*48;
     console.log("The amount in current dollar Rate (48) : " + total);
    let myCommission=total*(3/100);
     console.log("Commission : " + myCommission);
    total=total-myCommission;

    console.log("Total with -3% commission :" + total);
}