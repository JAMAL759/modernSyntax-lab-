
// Exercise one

const nums = [13, 87, 2, 89, 12, 4, 90, 63];

 const numTimesTwo = nums.map((number) => {
        return number*2;
})


console.log(numTimesTwo)



//Exericese two

const pizzaToppings = ['Pineapple', 'Olives', 'Anchovies'];

 
const firstIngredient = pizzaToppings[0];
const secondIngredient = pizzaToppings[1];

console.log(firstIngredient);
console.log(secondIngredient);


//Exercise three 

const car = {
    make: 'Audi',
    model: 'Q5',
  };

  const{make , model} = car;

  console.log(make);
  console.log(model);

  //Exercise four

  const morePizzaToppings = ['Cheese', 'Sauce'];


  let uncontroversialPizzaToppings = [...morePizzaToppings];

  console.log(uncontroversialPizzaToppings);


  //Exercise Five 

  const anotherCar = {
    make: 'Toyota',
    model: 'RAV4',
  };


  let myCar = {...anotherCar};

  myCar.make = "Range Rover";
  myCar.model = "vogue"


  console.log(myCar);

  //exercise 6 

  let propertyName =  "username";

  let userProfile = {
    [propertyName] : "Jamal"
  }

  console.log(userProfile);

  //Exercise 8 : 

  function exercise8(cat = "Cat" , adjective = "orange" ) {

    console.log ("The " ,cat  ," is " , adjective);
  }

  exercise8()

  exercise8( "Tiger" , "Pink");



  //exercise 9 
  const pizza = 'tasty';

console.log(pizza == 'tasty' ? 'yum' :'yuck');


//Exercise 10 

const localLangConfig =   null ;


let lang = localLangConfig || "es"

console.log(lang)



const  savedUserTheme = null;
let theme = savedUserTheme || "light";
console.log(theme)


// Exercise 11


const adventurer = {
    name: 'Alice',
  };

  let dog = adventurer.dog?.age;

console.log(dog); // undefined