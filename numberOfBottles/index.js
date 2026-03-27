function getMilk(money, costPerBottle) {   
  console.log("buy " + calcBottles(money / costPerBottle) + " botles of milk");
  
  return calcChange(money, 1.5);
}
function calcBottles(startingMoney, costPerBottle){
    var numberOfBottles = Math.floor(startingMoney /costPerBottle);
    return numberOfBottles;
}
function calcChange(startingAmount, costPerBottle) {
var change =startingAmount % costPerBottle;
return change;
}
console.log("Master here's your change: " + getMilk(10, 1.5) +  " Change" )