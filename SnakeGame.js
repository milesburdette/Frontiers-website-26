class SnakeGame{
    constructor(){
        this.canvas = document.getElementById("gameboard");
        this.scoreTag = document.getElementById("current-score");
        this.highScoreTag = document.getElementById("high-score");

        this.gridSide = 16;

        this.score = 0;
        this.highScore = localStorage.getItem("high-score") || 0;
        this.highScoreTag.innerText = `High Score: ${this.highScore}`
        this.timerId = null;

        this.snakeX = this.randomPosition();
        this.snakeY = this.randomPosition();
        this.vx = 0;
        this.vy = 0;
        this.snakeSpeed = 120;

        this.foodX = this.randomPosition();
        this.foodY = this.randomPosition();
        if (this.foodX === this.snakeX && this.foodY === this.snakeY) {
            this.foodX = this.randomPosition();
            this.foodY = this.randomPosition();
        }

        this.createObjects();
        this.controls = new SnakeControls(this.snake);
        this.draw();
        this.start();
    }
    randomPosition(){
        return Math.floor((Math.random() * this.gridSide) + 1);
    }
    createObjects(){
        this.snake = new Snake(
            this.snakeX,
            this.snakeY,
            this.vx,
            this.vy,
            "lightblue"
        );
        this.food = new Food(
            this.foodX,
            this.foodY,
            "red"
        );
    }
    draw(){
        let foodHtml = `<div style="background-color: ${this.food.color}; grid-area: ${this.food.y} / ${this.food.x}"></div>`;
        this.canvas.innerHTML = foodHtml + this.drawSnake();
    }
    drawSnake(){
        let snakeHtml = "";
        let snakeBody = this.snake.snakeBody;
        for (let i = 0; i < snakeBody.length; i++){
            if (i !== 0 && snakeBody[0][1] === snakeBody[i][1] && snakeBody[0][0] === snakeBody[i][0]){
                this.gameOver();
            }
            snakeHtml += `<div style="background-color: ${this.snake.color}; grid-area: ${snakeBody[i][1]} / ${snakeBody[i][0]}"></div>`;
        }
        return snakeHtml;
    }
    gameOver(){
        if (this.timerId !== null){
            clearInterval(this.timerId);
            this.timerId = null
        }
        alert("Game Over!");
    }
    start(){
        this.timerId = setInterval(() => this.gameLoop(this.gridSide), this.snakeSpeed);
    }
    gameLoop(side){
        if (this.snake.move(side)){
            this.gameOver();
        }
        this.draw();
        if (this.snake.headX === this.food.x && this.snake.headY === this.food.y){
            this.food.changeFoodPosition(this.gridSide);
            this.snake.growSnake(this.food.x, this.food.y);
        }
    }
}
window.addEventListener("DOMContentLoaded", () => {
    new SnakeGame();
})