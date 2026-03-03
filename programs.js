// ================= 1. Check First Element is Prime =================

function isPrime(num) {
    if (num <= 1) return false;

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}

function checkFirstElementPrime(arr) {
    if (arr.length === 0) {
        console.log("Array is empty");
        return;
    }

    let firstElement = arr[0];

    if (isPrime(firstElement)) {
        console.log(firstElement + " is Prime");
    } else {
        console.log(firstElement + " is Not Prime");
    }
}

checkFirstElementPrime([7, 10, 15]);


// ================= 2. Most Frequent Item =================

function mostFrequentItem(arr) {
    let frequency = {};
    let maxCount = 0;
    let mostFrequent;

    for (let i = 0; i < arr.length; i++) {
        let item = arr[i];
        frequency[item] = (frequency[item] || 0) + 1;

        if (frequency[item] > maxCount) {
            maxCount = frequency[item];
            mostFrequent = item;
        }
    }

    console.log("Most Frequent Item:", mostFrequent);
}

mostFrequentItem([3, 5, 3, 2, 5, 3, 7]);


// ================= 3. Odd or Even from 0 to 15 =================

for (let i = 0; i <= 15; i++) {
    if (i % 2 === 0) {
        console.log(i + " is Even");
    } else {
        console.log(i + " is Odd");
    }
}


// ================= 4. Sum of Squares =================

function sumOfSquares(arr) {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i] * arr[i];
    }

    console.log("Sum of Squares:", sum);
}

sumOfSquares([1, 2, 3, 4]);