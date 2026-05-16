 let video = document.getElementById("myVideo");
        let btn = document.getElementById("playBtn");
        let btns = document.getElementById("stopBtn");

        let car = document.getElementById("car");
        let up = document.getElementById("up");
        let down = document.getElementById("down");
        let gameScore = document.getElementById("score");

        let restartBtn = document.getElementById("restart"); 
        restartBtn.style.display = "none";


        let score = 0;



        btns.style.display = "none";
        up.style.display = "none";
        down.style.display = "none";

        up.addEventListener("click", () => {
            car.style.top = "33%";

        })

        down.addEventListener("click", () => {
            car.style.top = "66%";
        })


        btn.addEventListener("click", () => {
            video.play();
            turn();
            
        
        });

              btns.addEventListener("click", () => {
            video.play();
        
            turn2();
        });

         btns.addEventListener("click", () => {
            video.pause();
        });

        let turn = () => {
            if(btn.click = true){
                btn.style.display = "none";
                btns.style.display = "";
            }

            
        }

        let turn2 = () => {
            if(btns.click = true){
                btns.style.display = "none";
                btn.style.display = "";
            }
        }



        let finalTurn = () => {
            if(btn.click = true){
                btns
            }
        }



let stopGame = () => {
    btns.addEventListener("click", ()=> {
        gameRunning = false;
    })
}


restartBtn.addEventListener("click", () => {
    location.reload();
});





let obstacle = document.querySelector(".obstacle");
let obstacle1 = document.querySelector(".obstacle1");
let obstacle2 = document.querySelector(".obstacle2");
let obstacle3 = document.querySelector(".obstacle3");

let gameOver = document.getElementById("gameOver");

let obstacleLeft = 1300;
let obstacleLeft1 = 1900;
let obstacleLeft2= 2200;
let obstacleLeft3 = 2600;


let gameRunning = false;



btn.addEventListener("click", () => {

    gameRunning = true;
    up.style.display = "block";
    down.style.display = "block";

    obstacleMove();
    stopGame();
});




document.addEventListener("keydown", (event) => {

    if(event.key === "ArrowUp"){
        car.style.top = "33%";
    }

    if(event.key === "ArrowDown"){
        car.style.top = "68%";
    }

    if(event.key === "Enter"){
        gameRunning = true;
    up.style.display = "block";
    down.style.display = "block";
    video.play();

    obstacleMove();
    stopGame();
    btn.style.display = "none";
    btns.style.display = "block";
    }


    if(event.key === " "){
        location.reload();
    }

});




function obstacleMove(){

    let move = setInterval(() => {

        if(gameRunning){

            obstacleLeft -= 10;
            obstacleLeft1 -= 10;
            obstacleLeft2 -= 10;
            obstacleLeft3 -= 10;

            score = score + 1;

            gameScore.innerText = score;

            obstacle.style.left = obstacleLeft + "px";
            obstacle1.style.left = obstacleLeft1 + "px";
            obstacle2.style.left = obstacleLeft2 + "px";
            obstacle3.style.left = obstacleLeft3 + "px";


            // reset obstacle

            if(obstacleLeft < -100){

                obstacleLeft = 1000;
            }
               
            if(obstacleLeft1 < -100){

                obstacleLeft1 = 1000;
            }


            // collision detection

            let carRect = car.getBoundingClientRect();

            let obstacleRect = obstacle.getBoundingClientRect();
            let obstacleRect1 = obstacle1.getBoundingClientRect();


            if(

                carRect.left < obstacleRect.right &&
                carRect.right > obstacleRect.left &&
                carRect.top < obstacleRect.bottom &&
                carRect.bottom > obstacleRect.top

                

            ){

                video.pause();

                gameRunning = false;

                gameOver.style.display = "block";
                restartBtn.style.display = "block";
                btns.style.display = "none";
                up.style.display = "none";
                down.style.display = "none";

                clearInterval(move);
            }



            if(

                carRect.left < obstacleRect1.right &&
                carRect.right > obstacleRect1.left &&
                carRect.top < obstacleRect1.bottom &&
                carRect.bottom > obstacleRect1.top

                

            ){

                video.pause();

                gameRunning = false;

                gameOver.style.display = "block";
                restartBtn.style.display = "block";
                btns.style.display = "none";
                up.style.display = "none";
                down.style.display = "none";
                clearInterval(move);
            }

        }

    }, 30);

}