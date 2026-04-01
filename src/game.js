export class Game {
    constructor(canvas, populationSize, onGenerationEnd) {
        this.ctx = canvas.getContext('2d');
        this.canvas = canvas;
        this.frame = 0;
        this.score = 0;
        this.populationSize = populationSize;
        this.onGenerationEnd = onGenerationEnd;

        // Constants
        this.GRAVITY = 0.8;
        this.JUMP_FORCE = -15;
        this.GROUND_Y = 350;
        this.DINO_WIDTH = 40;
        this.DINO_HEIGHT = 44;
        this.OBSTACLE_SPEED_INITIAL = 6;
        this.OBSTACLE_SPEED_MAX = 15;

        this.restart();
    }

    reset() {
        this.frame = 0;
        this.score = 0;
        this.obstacleSpeed = this.OBSTACLE_SPEED_INITIAL;
        this.obstacles = [];
        this.nextObstacleFrame = 60;
    }

    restart() {
        this.reset();
        this.dinos = Array.from({ length: this.populationSize }, () => ({
            y: this.GROUND_Y - this.DINO_HEIGHT,
            vy: 0,
            isJumping: false,
            isDucking: false,
            alive: true,
            fitness: 0,
            brain: null // Will be assigned by GA
        }));
    }

    update() {
        this.frame++;
        this.score++;

        // Increase speed gradually
        if (this.frame % 100 === 0 && this.obstacleSpeed < this.OBSTACLE_SPEED_MAX) {
            this.obstacleSpeed += 0.1;
        }

        // Spawn obstacles
        if (this.frame >= this.nextObstacleFrame) {
            this.spawnObstacle();
            this.nextObstacleFrame = this.frame + 60 + Math.random() * 100;
        }

        // Update obstacles
        for (let i = this.obstacles.length - 1; i >= 0; i--) {
            this.obstacles[i].x -= this.obstacleSpeed;
            if (this.obstacles[i].x < -this.obstacles[i].width) {
                this.obstacles.splice(i, 1);
            }
        }

        // Update dinos
        let allDead = true;
        this.dinos.forEach(dino => {
            if (!dino.alive) return;
            allDead = false;

            // Physics
            dino.vy += this.GRAVITY;
            dino.y += dino.vy;

            if (dino.y > this.GROUND_Y - (dino.isDucking ? this.DINO_HEIGHT / 2 : this.DINO_HEIGHT)) {
                dino.y = this.GROUND_Y - (dino.isDucking ? this.DINO_HEIGHT / 2 : this.DINO_HEIGHT);
                dino.vy = 0;
                dino.isJumping = false;
            }

            // AI Decision
            if (dino.brain) {
                const obstacle = this.getNearestObstacle() || { x: this.canvas.width + 1000, y: 0, width: 20, height: 20, type: 'cactus' };
                const inputs = [
                    (obstacle.x - 50) / this.canvas.width, // Dist to obstacle
                    obstacle.width / 50, // Width
                    obstacle.height / 50, // Height
                    this.obstacleSpeed / 15, // Speed
                    dino.y / this.canvas.height // Dino Y
                ];
                
                const outputs = dino.brain.predict(inputs);
                const action = outputs.indexOf(Math.max(...outputs));

                if (action === 0 && !dino.isJumping) { // Jump
                    dino.vy = this.JUMP_FORCE;
                    dino.isJumping = true;
                    dino.isDucking = false;
                } else if (action === 1) { // Duck
                    dino.isDucking = true;
                } else {
                    dino.isDucking = false;
                }
            }

            // Collision Check
            this.obstacles.forEach(obs => {
                if (this.checkCollision(dino, obs)) {
                    dino.alive = false;
                    dino.fitness = this.score;
                }
            });
            
            // Keep fitness updated if still alive
            if (dino.alive) {
                dino.fitness = this.score;
            }
        });

        if (allDead) {
            this.onGenerationEnd();
        }
    }

    spawnObstacle() {
        const types = ['cactus', 'cactus_large', 'bird'];
        const type = types[Math.floor(Math.random() * 2)]; // Start with cacti only for now
        const width = 20 + Math.random() * 30;
        const height = 20 + Math.random() * 40;
        
        this.obstacles.push({
            x: this.canvas.width,
            y: this.GROUND_Y - height,
            width,
            height,
            type
        });
    }

    getNearestObstacle() {
        return this.obstacles.find(obs => obs.x + obs.width > 50);
    }

    checkCollision(dino, obs) {
        // Tighter hitboxes for better feel
        const dWidth = this.DINO_WIDTH - 20;
        const dHeight = dino.isDucking ? (this.DINO_HEIGHT / 2) - 5 : this.DINO_HEIGHT - 10;
        const dX = 60; // Slightly inside the drawn 50
        const dY = dino.y + (dino.isDucking ? 5 : 5); // dino.y is already top of current state

        return (
            dX < obs.x + obs.width - 5 &&
            dX + dWidth > obs.x + 5 &&
            dY < obs.y + obs.height - 5 &&
            dY + dHeight > obs.y + 5
        );
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Ground
        this.ctx.strokeStyle = '#555';
        this.ctx.beginPath();
        this.ctx.moveTo(0, this.GROUND_Y);
        this.ctx.lineTo(this.canvas.width, this.GROUND_Y);
        this.ctx.stroke();

        // Obstacles
        this.ctx.fillStyle = '#ff4b2b';
        this.obstacles.forEach(obs => {
            this.ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
        });

        // Dinos
        this.dinos.forEach((dino, idx) => {
            if (!dino.alive) return;
            this.ctx.fillStyle = idx === 0 ? '#00f3ff' : 'rgba(0, 243, 255, 0.3)';
            const h = dino.isDucking ? this.DINO_HEIGHT / 2 : this.DINO_HEIGHT;
            this.ctx.fillRect(50, dino.y, this.DINO_WIDTH, h);
        });

        // UI: Score & Best Score
        this.ctx.fillStyle = '#fff';
        this.ctx.font = '20px "Segoe UI", Tahoma, Geneva, Verdana, sans-serif';
        this.ctx.textAlign = 'right';
        this.ctx.shadowBlur = 4;
        this.ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
        this.ctx.fillText(`Score: ${Math.floor(this.score)}`, this.canvas.width - 20, 40);
        
        this.ctx.font = '14px "Segoe UI", Tahoma, Geneva, Verdana, sans-serif';
        this.ctx.fillText(`Gen Best: ${Math.floor(this.dinos.reduce((m, d) => Math.max(m, d.fitness), 0))}`, this.canvas.width - 20, 65);
        this.ctx.shadowBlur = 0;
    }
}
