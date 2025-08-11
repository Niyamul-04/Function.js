// /*
// *objective : write a fuction to give me the some of all numbers in an array
// /  

function sumOfNumbers(numbers){
    let sum = 0;
    for (const number of numbers){
        console.log(number);
        sum = sum+ number;
    }
      return sum;
}

const numbs = [ 3, 56, 78, 7];
const sum = sumOfNumbers(numbs);
console.log(numbers);