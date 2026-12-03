//   Iteration 1 | Find the Maximum
//   function maxOfTwoNumbers(num1, num2) {
//       if (num1 > num2) {
//       return(num1) }
//       else return (num2)
//   }
//   maxOfTwoNumbers(10 , 15)




//   Iteration 2 | Find the Longest Word

//   function findLongestWord(words){
//       if (words.length === 0) {return null;}

//       let longestWord = words[0];

//      for (let i = 1; i < words.length; i++)
//           {if(words[i].length > longestWord.length){
//               longestWord = words[i]
//           }
//   }

//   return longestWord; }
//   const words = ["mystery", "brother", "aviator", "crocodile", "pearl", "orchard", "crackpot"];
//   console.log(findLongestWord(words));


//  const words2 = ["machine", "subset", "trouble", "starting", "matter", "eating", "truth", "disobedience"];

//  function doesWordExist(words2, wordSearch) {
//      if (words2.length === 0) {return null;}
//     else if (words2.includes(wordSearch)) {return true;}
//     else return false;
//  }
//  console.log(doesWordExist(words2 ,"subset"));


//   Iteration 3 | Sum Numbers
//   const numbers = [6, 12, 1, 18, 13, 16, 2, 1, 8, 10];
//   function sumNumbers(numbers){
//   let sum = 0;
//   for (let i=0;i < numbers.length; i++) {
//        sum += numbers[i]
//   }
//       return sum ; 
//   }

//   console.log(sumNumbers(numbers))




//    Iteration 4 | Numbers Average
//   const numbers2 = [2, 6, 9, 10, 7, 4, 1, 9];

//   function averageNumbers(numbers2) {
//       let sum = 0;
//       for (let i = 0; i < numbers2.length ; i++) {
//             sum += numbers2[i] 
//       }
//         return sum/numbers2.length;
//   }

//   console.log(averageNumbers(numbers2))

//  Iteration 5 | Find Elements

// const words2 = ["machine", "subset", "trouble", "starting", "matter", "eating", "truth", "disobedience"];

// function doesWordExist(words2, wordSearch) {
//     if (words2.length === 0) {
//         return null;
//     } else if (words2.includes(wordSearch)) {
//         return true;
//     } else {
//         return false;
//     }
// }

// console.log(doesWordExist(words2, "truth"));