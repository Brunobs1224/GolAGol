const game = document.getElementById("canvas");
const gamepronto = game.getContext("2d");
const buttonpause = document.getElementById("button");

let positionarcx = game.width/2;
let positionarcy = game.height/2;

let velocidadearcx = 5;
let velocidadearcy = 5;

let barra1x = 5;
let barra1y = 5;
let barra1Width = 10;
let barra1Height = game.height/3

let barra2x = game.width - 15;
let barra2y = 200;
let barra2Width = 10;
let barra2Height = game.height/3

let p1 = 0;
let p2 = 0;

let pausado = true;

document.addEventListener("keydown", (e) =>{
    if (e.key === "ArrowUp") {
    barra2y -= 20;
    if (barra2y <= 0) {
        barra2y = 0;
    }
    }
    if (e.key === "ArrowDown") {
    barra2y += 20;
    if ((barra2y + barra2Height) >= game.height) {
        barra2y = game.height - barra2Height;
    }
    }
    if (e.key === "w") {
    barra1y -= 20;
    if (barra1y <= 0) {
        barra1y = 0;
    }
    }
    if (e.key === "s") {
    barra1y += 20;
    if ((barra1y + barra1Height) >= game.height) {
        barra1y = game.height - barra1Height;
    }
    }

        
    })

buttonpause.addEventListener("click", () => {
    pausado = !pausado;
})

function loop(){
    if (pausado) {
        requestAnimationFrame(loop);
        return;
    }
    gamepronto.clearRect(0, 0, game.width, game.height);

    positionarcx = positionarcx + velocidadearcx;
    positionarcy = positionarcy + velocidadearcy;


    gamepronto.beginPath();
    gamepronto.arc(positionarcx, positionarcy, 10, 0, Math.PI*2);
    gamepronto.fillStyle = "white";
    gamepronto.fill();


    gamepronto.arc(game.width/2, game.height/2, 70, 0, Math.PI*2);
    gamepronto.fillStyle = "white";
    gamepronto.fill();


    gamepronto.fillStyle = "blue";
    gamepronto.fillRect((game.width/2-5), 0, 10, game.height);
    

    gamepronto.fillStyle = "green";
    gamepronto.fillRect(barra1x, barra1y, barra1Width, barra1Height);
    

    gamepronto.fillStyle = "red";
    gamepronto.fillRect(barra2x, barra2y, barra2Width, barra2Height);


    gamepronto.fillStyle = "white";
    gamepronto.font = "40px Arial";
    let largura = gamepronto.measureText("0").width;
    gamepronto.fillText(p1, game.width/2-70, 40);
    gamepronto.fillText(p2, game.width/2+70-largura, 40);
    

    if (positionarcy<0 || positionarcy>game.height) {
        velocidadearcy = -velocidadearcy;
    }
/*-----------------------------------------------*/

    if (
        positionarcx-10 < barra1x+barra1Width &&
        positionarcx +10 > barra1x &&
        positionarcy+10 > barra1y &&
        positionarcy-10<barra1y + barra1Height
    )
    
    {
        velocidadearcx = -velocidadearcx;
    }

/*-----------------------------------------------*/
    if (
        positionarcx + 10>barra2x &&
        positionarcx - 10 < barra2x+barra2Width &&
        positionarcy + 10 > barra2y&&
        positionarcy-10<barra2y + barra2Height
    )
    
    {
        velocidadearcx = -velocidadearcx
    }
    

    if (positionarcx+10 > barra2x+barra2Width)
        {p1 += 1
        positionarcx = game.width/2;
        positionarcy = game.height/2;
        }

    if (positionarcx-10 < barra1x)
        {p2 += 1
        positionarcx = game.width/2;
        positionarcy = game.height/2;
        }
    
    

    requestAnimationFrame(loop);
};
loop();
