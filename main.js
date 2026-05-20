 /* console.log("Hello World");
 console.log(typeof "Dave");
 console.log(typeof 42);
 console.log(typeof true); */

// Strings
/* const myVariable = "Mathematics"; */

/* // String Methods
console.log(myVariable.slice(5,2)); */

/* // String Methods
console.log(myVariable.toLowerCase()); */

/* // String Methods
console.log(myVariable.toUpperCase()); */

/*  // String Methods
 console.log(myVariable.includes("div")); */

 /* // String Methods
 console.log(myVariable.split("")); */

 /* // String Methods
 console.log("Joe,John,Dave".split(",")); */

 /* // String Methods
 console.log("Every good boy does fine".split(" ")); */



 // Numbers

 // An integer is a whole number
/*  const myNumber = 42; */

/*  // A numbder with a decimal point is a float which
 references the "floating point" */
/*  const myFloat = 42.0;

const myString ="42.123abc" */
/* const myString ="42" */

/*  console.log(myFloat); */
/*  console.log(myNumber === myFloat); */
/*  console.log(myNumber === myString); */
/*  console.log(myString + 3); */
 /* console.log(Number(myString) === myNumber); */
 /* console.log(Number(undefined)) */

 //The Number.parseFloat() method parses an argument and
// returns a floating point number. If a number cannot be
// parsed from the argument, it returns NaN.

//The toFixed() method formats a number according to how
// many decimal points you provide as the parameter.

/* console.log(Number.parseFloat(myString)) */
/* console.log(Number.parseFloat(myString).toFixed(2)); */
/* console.log(Number.parseInt(myString).toFixed(2)); */
/*  console.log(typeof Number.parseFloat(myString));  */
  /* console.log(Number.parseFloat(4.2327abc).toFixed(2)
toString()); */


//NaN is an acronym for Not a Number

//The Number.isNaN() method determines whether the passed
//value is NaN AND its type is Number.
/* Number.isNaN() */

//The global isNaN() function determines whether a value is NaN or not.

/* console.log(Number.isNaN("Dave")) */






// Math Method and Properties
/*console.log(Math.PI); 
console.log(Math.trunc(Math.PI));
console.log(Math.round(3.5));
console.log(Math.floor(Math.PI)); */

/* console.log(Math.pow(2, 4)); */
/* console.log(Math.min(2, 9.2,9)); */

//  From 1 to 10
/* console.log(Math.floor(Math.random() * 10) + 1);
console.log(Math.floor(Math.random() * 10) + 1);
console.log(Math.floor(Math.random() * 10) + 1);
console.log(Math.floor(Math.random() * 10) + 1);
console.log(Math.floor(Math.random() * 10) + 1);
console.log(Math.floor(Math.random() * 10) + 1);

 */




// Your First Code Challenge

// Write code that will return a random letter from your name

/* console.log("Mikel".charAt()) */
/* console.log(Math.floor(Math.random() * 4 + 1);
console.log(Math.floor(Math.random() * 4 + 1);
console.log(Math.floor(Math.random() * 4 + 1); */

// Do you see the problem???

// Let's make this work for ALL names
/* const anyName = "Melvin" */
// What about the number?
/* console.log(anyName.charAt(Math.floor(Math.random() * anyName.length))); */
/* console.log(anyName.charAt(Math.floor(Math.random() * 4))); */
/* console.log("Mikel".charAt(Math.floor(Math.random() * 4))); */
/* console.log("Mikel".charAt(Math.floor(Math.random() * 4)));

console.log("Mikel".charAt(Math.floor(Math.random() * 4)));
console.log("Mikel".charAt(Math.floor(Math.random() * 4))); */



// Conditionals: If Statements

/* //syntax
if (Condition) {
  //run some code
} else {
  //run some different code
} */
/* let customerIsBanned = false;
let soup = "chicken noodle soup"
let reply:
if (customerIsBanned) {
  reply = "No soup for you!";
}
else if (soup & crackers) {
  reply = `Here's your order of ${soup} & crackers`;
} else {
else if (soup) {
  reply = `Here's your order of ${soup}`;
} else {
  reply = "Sorry, we're out of soup";
}
console.log(reply); */

/* let testScore = 89;
let collegesStudent = true;
let grade;

if (testScore >= 90) {
    grade = "A";
} else if (testScore >=80) {
    grade = "B";
}
} else if (testScore >=70) {
    grade = "C";
}
} else if (testScore >=60) {
    grade = "D";
} else {
  // Nested if statement
  if (collegesStuden) {
    grade = "U";
  } else {
    grade = "F";
  }
}
  console.log(grade); */

  // Decision treel
/*   if (playerOne === computer) {
    // tie game!
  } else if (playerOne === "rock") {
      if (computer === "paper"){
        // coputer wins
     } else {
      //playerOne wins
    }
  } else if (playerOne === "paper") {
      if (computer === "scissors"){
        // coputer wins
     } else {
      //playerOne wins
    }

  }  else {
     if (computer === "rock"){
        // coputer wins
     } else {
      //playerOne wins
    }

  }  */

    // Conditionals: Switch Statements 
/* 
    // syntax
    switch ("2") {
       
      case 1:
          console.log("1");
        break;

        case 2:
          console.log("2");
          break;

        case 3:
          console.log("3");
          break;

          default:
         console.log("No match");
   */

         let playerOne = "rock";
         let computer = "paper";

         switch (playerOne){
          case computer:
            console.log("Tie games!");
            break;
            case "rock":
              if (computer === "paper") {
                console.log("computer wins!");
              } else {
                console.log("playerOne wins!")
              }
              break;
            break;
            case "rock":
              if (computer === "scissors") {
                console.log("computer wins!");
              } else {
                console.log("playerOne wins!")
              }
              break;
              default:
                 if (computer === "rock") {
                console.log("computer wins!");
              } else {
                console.log("playerOne wins!")
              }  
         }
