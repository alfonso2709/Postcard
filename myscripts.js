let states = document.getElementById("states");
let postcard = document.getElementById("postcard");
let greeting = document.getElementById("greeting");
let heading = document.getElementById("state=heading");

// Add event listener here
states.addEventListener("change", changeState);

function changeState(){
    postcard.style.backgroundImage=`url('img/${states.value}@2x.jpg')`;
}