let a = prompt("enter the max range: ");
let rn = Math.floor(Math.random() * a ) + 1;
console.log(rn);//aise hi use kiya h
let guess = prompt("enter the guess number: ");

while(true){
    if(guess == "quit"){
        console.log("You have quit");
        break;
    }
    else if(guess == rn){
        console.log("congrats you win");
        break;
    }
    else if(guess > rn){
        guess = prompt("your guess is greater than the random number");
    }
    else{
        guess = prompt("your guess is smaller than the random number");
    }
}