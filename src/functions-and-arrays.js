// Iteration 1 | Find the Maximum
function maxOfTwoNumbers(num1, num2) {
    return num1 > num2 ? num1 : 
           num2 > num1 ? num2 :
           num1;           
}


// Iteration 2 | Find the Longest Word
const words = ["mystery", "brother", "aviator", "crocodile", "pearl", "orchard", "crackpot"];

function findLongestWord(wordsArr) {

    if (wordsArr.length === 0){
        return null;
    }
    let longestWord = "";
     for (let i = 0 ; i < wordsArr.length; i++) {
        if (wordsArr[i].length > longestWord.length) {
            longestWord = wordsArr[i];
        }
    }
    return longestWord; 


}




// Iteration 3 | Sum Numbers
const numbers = [6, 12, 1, 18, 13, 16, 2, 1, 8, 10];

function sumNumbers(numbersArr) {

    if (numbersArr.length === 0){
        return 0;
    }
    let sum = 0;
    for (let i = 0 ; i < numbersArr.length; i++) {
        sum += numbersArr[i];
    }
    return sum 

}




// Iteration 4 | Numbers Average
const numbers2 = [2, 6, 9, 10, 7, 4, 1, 9];

function averageNumbers(numbersArr) {

    
    if (numbersArr.length === 0){
        return 0;
    }
     let sum = 0;
    for (let i = 0 ; i < numbersArr.length; i++) {
        sum += numbersArr[i];
    }

    return sum / numbersArr.length
  

}




// Iteration 5 | Find Elements
const words2 = ["machine", "subset", "trouble", "starting", "matter", "eating", "truth", "disobedience"];

function doesWordExist(wordsArr , searchWord) {

    if (wordsArr.length === 0){
        return null;
    }
    let found = false;
    wordsArr.find(word => {
        if (word === searchWord) {
            found = true;
           
        }
        
    });

     return found ;

}

