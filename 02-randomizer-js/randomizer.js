let randomNum;
let min = 1;
let max = 6;
const randomBtn = document.getElementById("randomBtn").addEventListener("click", function(){
    randomNum = Math.floor(Math.random() * max + min);
    document.getElementById("randomLbl").textContent = randomNum;
})