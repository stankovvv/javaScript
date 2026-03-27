function bmiCalculator(weight, height) {
    var bmi =  weight / Math.pow(height, 2)
    return Math.floor(bmi)
}

bmiCalculator(1.8, 65);