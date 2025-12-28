// FizzBuzz: Print numbers from 1 to 100, 
// but for multiples of three print "Fizz", for multiples of five print "Buzz", 
// and for multiples of both print "FizzBuzz".
// replacing multiples of 3 with "Fizz", multiples of 5 with "Buzz", 
// and multiples of both with "FizzBuzz"

function fizzbuzz(){
    let result = "";
    for(let i = 1; i < 100; i++){
        if(i % 3 == 0 && i % 5 != 0){
            result = "fizz";
        }else if(i % 5 == 0 && i % 3 != 0){
            result = "buzz";
        }else if(i % 3 == 0 && i % 5 == 0){
            result = "fizzbuzz";
        }else{
            result = i;
        }
        console.log(result);
    }
}

// Fibonacci Sequence: 
// a series of numbers where each number is 
// the sum of the two preceding ones, starting with 0 and 1 (0, 1, 1, 2, 3, 5, 8, 13...)

function fibonacci(n){
    let first = 0;
    let second = 1;
    console.log(first);
    console.log(second);
    for(let i = 0; i < n; i++){
        let next = first + second;
        first = second;
        second = next;
        console.log(next);
    }
}

// Factorial Calculation: Compute the factorial of a number. 
// example 5! = 5 × 4 × 3 × 2 × 1 = 120

function factorial(n){
    for(let i = n; i > n - 1; i--){
        result = n ;
    }
    console.log(final);
}

// Reverse a String/Array: Write a function
//  to reverse the order of characters in a 
// string or elements in an array, sometimes 
// without using built-in methods.

function reverseString(){
    let char = "hello";
    let reversed = "";
    for(let i = char.length - 1; i >= 0; i--){
        reversed += char[i];
    }
    console.log(reversed);
}

// Palindrome Checker: Determine if a string or 
// number reads the same forwards and backwards.

function palindrome(char){
    let result = "";
    for(let i = 0; i < char.length; i++){
        if(char[0] === char[char.length - 1]){
            result = "palindrome";
        }else{
            result = "not palindrome";
        }
    }

    console.log(result);
}

// Find the Maximum/Minimum Element: 
// Identify the largest or smallest value in an array.

function maximum(){
    // ang flow kay e sort nato ang array from largest to small
    let arr = [3, 5, 13, 30, 9, 5]
    for(let i = 0; i < arr.length; i++){
        for(let j = 0; j < arr.length; j++){
            if(arr[j + 1] > arr[j]){
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    console.log(arr[0]);
}

function countfrequency(char){
    let letter = {};
    for(let i = 0; i < char.length; i++){
        if(letter[char[i]]){
            letter[char[i]]++;
        }else{
            letter[char[i]] = 1;
        }
    }
    console.log(letter);
}

// Remove Duplicates: Create a function that returns 
// an array with only the unique elements from an input array. 

function removeDuplicates(char){
    let uniqueStrings = [];
    for(let i = 0; i < char.length; i++){
        if(!uniqueStrings.includes(char[i])){
            uniqueStrings.push(char[i]);
        }
    }

    console.log(uniqueStrings);
}

removeDuplicates("sleepy");



