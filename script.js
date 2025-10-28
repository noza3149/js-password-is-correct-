const password = "Securepass2024";
const firstLetter = password[0];
const lastLetter = password[password.length - 1];
const secondLetter = password[1];
const beforeLastLetter = password[password.length - 2];

const validLenght = password.length >= 10 && password.length <= 20;
const validFirstLetter = firstLetter >= "A" && firstLetter <= "Z";
const validSecondLetter = secondLetter >= "a" && secondLetter <= "z";
const validLastLetter = lastLetter >= "0" && lastLetter <= "9";
const validBeforeLastLetter =
  beforeLastLetter >= "0" && beforeLastLetter <= "9";

let strengthScore = 0;
if (validLenght) strengthScore += 20;
if (validFirstLetter) strengthScore += 20;
if (validSecondLetter) strengthScore += 20;
if (validLastLetter) strengthScore += 20;
if (validBeforeLastLetter) strengthScore += 20;

console.log(strengthScore);

let passwordCategory;
if (strengthScore === 100) {
  passwordCategory = "ძალიან ძლიერი პაროლი";
} else if (strengthScore >= 80) {
  passwordCategory = "ძლიერი პაროლი";
} else if (strengthScore >= 60) {
  passwordCategory = "საშუალო პაროლი";
} else if (strengthScore >= 40) {
  passwordCategory = "სუსტი პაროლი";
} else {
  passwordCategory = "ძალიან სუსტი პაროლი";
}

if (
  validLenght &&
  validFirstLetter &&
  validSecondLetter &&
  validLastLetter &&
  validBeforeLastLetter
) {
  console.log("პაროლი აკმაყოფილებს ყველა მოთოხვნას და არის ვალიდური.");
} else {
  if (!validLenght) {
    console.log("პაროლის სიგრძე უნდა იყოს 10დან 20 სიმბოლომდე");
  } else if (!validFirstLetter) {
    console.log("პაროლი უნდა იწყებოდეს დიდი ასოთი");
  } else if (!validSecondLetter) {
    console.log("პაროლის მეორე სიმბოლო უნდა იყოს პატარა ასო");
  } else if (!validLastLetter) {
    console.log("პაროლი უნდა მთავრდებოდეს რიცხვით");
  } else if (!validBeforeLastLetter) {
    console.log("პაროლის ბოლოს წინა სიმბოლო უნდა იყოს რიცხვი");
  }
}

console.log(`მომხმარებლის პაროლი: ${password}`);
console.log(`კატეგორია: ${passwordCategory}`);
console.log(`სიძლიერის ქულა: ${strengthScore}`);