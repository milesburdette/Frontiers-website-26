class PongGame {
    constructor() {
        this.canvas = document.getElementById("gameboard");
        this.ctx = this.canvas.getContext("2d");
        this.scoreboard = document.getElementById("scoreboard");
        this.resetButton = document.getElementById("resetbutton");
        this.onePlayerBtn = document.getElementById("onePlayerBtn");
        this.twoPlayerBtn = document.getElementById("twoPlayerBtn");
        this.mode = "2P";
        this.difficultySelect = document.getElementById("difficulty");
        this.difficulty = "normal";

        this.difficultySettings = {
            easy:   { ballSpeed: 1.5,   aiSpeed: 1.8, aiDeadZone: 19, aiUpdateInterval: 18, aiError: 80 },
            normal: { ballSpeed: 2.5,   aiSpeed: 3, aiDeadZone: 17, aiUpdateInterval: 13, aiError: 40 },
            hard:   { ballSpeed: 5, aiSpeed: 8, aiDeadZone: 5,  aiUpdateInterval: 1,  aiError: 0  }
        };

        this.aiFrameCount = 0;

        this.boardWidth = 500;
        this.boardHeight = 500;
        this.aiTargetY = this.boardHeight / 2;

        this.paddleWidth = 25;
        this.paddleHeight = 100;
        this.paddleSpeed = 5;

        this.ballRadius = 12.5;
        this.ballSpeed = this.difficultySettings.normal.ballSpeed;
        this.timerId = null;
        this.canvas.width = this.boardWidth;
        this.canvas.height = this.boardHeight

        this.score = new Score();
        
        this.creatObjects();

        this.controls = new keyBoardControls(this.leftPaddle, 
            this.rightPaddle, 
            this.paddleSpeed
        );

        this.resetButton.addEventListener("click", () => this.resetGame());
        this.onePlayerBtn.addEventListener("click", () => this.setMode("1P"));
        this.twoPlayerBtn.addEventListener("click", () => this.setMode("2P"));
        this.difficultySelect.addEventListener("change", (event) => this.setDifficulty(event.target.value));
        this.updateScore();
        this.draw();
        this.start();

    }

    creatObjects() {
        this.leftPaddle = new Paddle(
            0,
            this.boardHeight / 2 - this.paddleHeight / 2,
            this.paddleHeight,
            this.paddleWidth,
            "blue",
            this.boardHeight
        );
        this.rightPaddle = new Paddle(
            this.boardWidth - this.paddleWidth,
            this.boardHeight / 2 - this.paddleHeight / 2,
            this.paddleHeight,
            this.paddleWidth,
            "red",
            this.boardHeight
        );

        this.resetBall();
    }

    resetBall() {
        const direction = Math.random() < 0.5 ? -1 : 1;
        const verticleDirection = Math.random() < 0.5 ? -1 : 1;

        this.ball = new Ball(
            this.boardWidth / 2,
            this.boardHeight / 2,
            this.ballSpeed * direction,
            this.ballSpeed * verticleDirection,
            this.ballRadius,
            "hotpink"
        )
    }

    clearBoard() {
        this.ctx.fillStyle = "grey";
        this.ctx.fillRect(0, 0, this.boardWidth, this.boardHeight);
    }
    draw() {
        this.clearBoard();
        this.ball.draw(this.ctx);
        this.leftPaddle.draw(this.ctx);
        this.rightPaddle.draw(this.ctx);

    }

    start() {
        this.timerId = setInterval( () => this.gameLoop(), 10);
    }

    stop() {
        if (this.timerId !== null) {
            clearInterval(this.timerId);
            this.timerId = null;
        }
    }

    gameLoop() {
        this.update();
        this.draw();
    }

    update() {
        this.leftPaddle.move();
        if (this.mode === "1P") {
            this.updateAI();
        }
        this.rightPaddle.move();
        this.ball.bounceOffTopAndBottom(this.boardHeight);
        this.ball.bounceOffLeftPaddle(this.leftPaddle);
        this.ball.bounceOffRightPaddle(this.rightPaddle);
        this.ball.move();
        this.checkScore()
    }

    setMode(mode) {
        this.mode = mode;
        this.rightPaddle.stop();
    }

     setDifficulty(difficulty) {
        this.difficulty = difficulty;
        this.ballSpeed = this.difficultySettings[difficulty].ballSpeed;
        this.resetBall();
    }

    updateAI() {
        const settings = this.difficultySettings[this.difficulty];
        this.aiFrameCount++;

        if (this.aiFrameCount % settings.aiUpdateInterval === 0) {
            const error = (Math.random() * 2 - 1) * settings.aiError;
            this.aiTargetY = this.ball.y + error;
        }

        const paddleCenter = this.rightPaddle.y + this.rightPaddle.height / 2;

        if (this.aiTargetY < paddleCenter - settings.aiDeadZone) {
            this.rightPaddle.moveUp(settings.aiSpeed);
        } else if (this.aiTargetY > paddleCenter + settings.aiDeadZone) {
            this.rightPaddle.moveDown(settings.aiSpeed);
        } else {
            this.rightPaddle.stop();
        }
    }

    updateScore() {
        this.scoreboard.innerHTML = this.score.getScore();
    }

    checkScore() {
        if (this.ball.isPastLeftWall()) {
            this.score.rightScore();
            this.afterScore();
        }
        if (this.ball.isPastRightWall(this.boardWidth)) {
            this.score.leftScore();
            this.afterScore();
        }
    }

    afterScore() {
        this.updateScore();
        this.resetPaddles();
        this.resetBall();
    }

    resetPaddles() {
        const centerY = this.boardHeight / 2 - this.paddleHeight / 2;
        this.leftPaddle.reset(centerY);
        this.rightPaddle.reset(centerY);
    }

    resetGame() {
        this.stop();
        this.score.reset();
        this.updateScore();
        this.resetPaddles();
        this.resetBall();
        this.draw();
        this.start();
    }

}



window.addEventListener("DOMContentLoaded", () => {
    new PongGame();
});