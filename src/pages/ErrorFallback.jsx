import { useEffect, useRef, useState } from "react";

// Brick Breaker Game (all-in-one for ErrorFallback page)
function BrickBreaker() {
    const canvasRef = useRef();
    const [score, setScore] = useState(0);
    const [gameOver, setGameOver] = useState(false);
    const [started, setStarted] = useState(false);

    // Game constants
    const width = 600;
    const height = 360;
    const paddleWidth = 120;
    const paddleHeight = 10;
    const ballRadius = 7;
    const brickRowCount = 4;
    const brickColumnCount = 11;
    const brickWidth = 46;
    const brickHeight = 14;
    const brickPadding = 6;
    const brickOffsetTop = 30;
    const brickOffsetLeft = 8;

    // Game state
    const paddleX = useRef((width - paddleWidth) / 2);
    const ball = useRef({
        x: width / 2,
        y: height - 30,
        dx: 2,
        dy: -2,
        speed: 2,
    });
    const bricks = useRef([]);

    // Init bricks
    function initBricks() {
        const arr = [];
        for (let c = 0; c < brickColumnCount; c++) {
            arr[c] = [];
            for (let r = 0; r < brickRowCount; r++) {
                arr[c][r] = { x: 0, y: 0, status: 1 };
            }
        }
        bricks.current = arr;
    }

    useEffect(() => {
        initBricks();
        setScore(0);
        setGameOver(false);
        setStarted(false);
        ball.current = {
            x: width / 2,
            y: height - 30,
            dx: 2,
            dy: -2,
            speed: 2,
        };
        paddleX.current = (width - paddleWidth) / 2;
        // eslint-disable-next-line
    }, []);

    useEffect(() => {
        if (!started || gameOver) return;
        let animationFrameId;
        const ctx = canvasRef.current.getContext("2d");

        function drawBricks() {
            for (let c = 0; c < brickColumnCount; c++) {
                for (let r = 0; r < brickRowCount; r++) {
                    if (bricks.current[c][r].status === 1) {
                        const brickX = c * (brickWidth + brickPadding) + brickOffsetLeft;
                        const brickY = r * (brickHeight + brickPadding) + brickOffsetTop;
                        bricks.current[c][r].x = brickX;
                        bricks.current[c][r].y = brickY;
                        ctx.beginPath();
                        ctx.rect(brickX, brickY, brickWidth, brickHeight);
                        ctx.fillStyle = "#00FF88";
                        ctx.shadowColor = "#00FF88";
                        ctx.shadowBlur = 8;
                        ctx.fill();
                        ctx.closePath();
                        ctx.shadowBlur = 0;
                    }
                }
            }
        }

        function drawPaddle() {
            ctx.beginPath();
            ctx.rect(paddleX.current, height - paddleHeight - 8, paddleWidth, paddleHeight);
            ctx.fillStyle = "#18181B";
            ctx.strokeStyle = "#00FF88";
            ctx.lineWidth = 2;
            ctx.shadowColor = "#00FF88";
            ctx.shadowBlur = 8;
            ctx.fill();
            ctx.stroke();
            ctx.shadowBlur = 0;
            ctx.closePath();
        }

        function drawBall() {
            ctx.beginPath();
            ctx.arc(ball.current.x, ball.current.y, ballRadius, 0, Math.PI * 2);
            ctx.fillStyle = "#00FF88";
            ctx.shadowColor = "#00FF88";
            ctx.shadowBlur = 8;
            ctx.fill();
            ctx.shadowBlur = 0;
            ctx.closePath();
        }

        function drawScore() {
            ctx.font = "bold 18px Poppins, sans-serif";
            ctx.fillStyle = "#ffffffcc";
            ctx.fillText("Score: " + score, 16, 22);
        }

        function draw() {
            ctx.clearRect(0, 0, width, height);
            drawBricks();
            drawPaddle();
            drawBall();
            drawScore();
        }

        function collisionDetection() {
            for (let c = 0; c < brickColumnCount; c++) {
                for (let r = 0; r < brickRowCount; r++) {
                    const b = bricks.current[c][r];
                    if (b.status === 1) {
                        if (
                            ball.current.x > b.x &&
                            ball.current.x < b.x + brickWidth &&
                            ball.current.y > b.y &&
                            ball.current.y < b.y + brickHeight
                        ) {
                            ball.current.dy = -ball.current.dy;
                            b.status = 0;
                            setScore((s) => s + 10);
                            if (score + 10 === brickRowCount * brickColumnCount * 10) {
                                setGameOver(true);
                            }
                        }
                    }
                }
            }
        }

        function animate() {
            if (gameOver) return;

            draw();
            collisionDetection();

            // Ball movement
            ball.current.x += ball.current.dx * ball.current.speed;
            ball.current.y += ball.current.dy * ball.current.speed;

            // Wall collision
            if (ball.current.x + ballRadius > width || ball.current.x - ballRadius < 0) {
                ball.current.dx = -ball.current.dx;
            }
            if (ball.current.y - ballRadius < 0) {
                ball.current.dy = -ball.current.dy;
            }

            // Paddle collision
            if (
                ball.current.y + ballRadius > height - paddleHeight - 8 &&
                ball.current.x > paddleX.current &&
                ball.current.x < paddleX.current + paddleWidth
            ) {
                ball.current.dy = -ball.current.dy;
            }

            // Missed paddle
            if (ball.current.y + ballRadius > height) {
                setGameOver(true);
            } else if (!gameOver) {
                animationFrameId = requestAnimationFrame(animate);
            }
        }

        animate();

        return () => cancelAnimationFrame(animationFrameId);
        // eslint-disable-next-line
    }, [started, gameOver, score]);

    // Keyboard Paddle movement
    useEffect(() => {
        function movePaddle(e) {
            if (gameOver) return;
            if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
                paddleX.current = Math.max(paddleX.current - 36, 0);
            } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
                paddleX.current = Math.min(paddleX.current + 36, width - paddleWidth);
            }
            // Restart game
            if (e.key === " " && !started) {
                setStarted(true);
            }
            if (e.key === "r" && gameOver) {
                setScore(0);
                setGameOver(false);
                setStarted(false);
                initBricks();
                ball.current = {
                    x: width / 2,
                    y: height - 30,
                    dx: 2,
                    dy: -2,
                    speed: 2,
                };
                paddleX.current = (width - paddleWidth) / 2;
            }
        }
        window.addEventListener("keydown", movePaddle);
        return () => window.removeEventListener("keydown", movePaddle);
        // eslint-disable-next-line
    }, [gameOver, started]);

    // Mouse move for paddle
    useEffect(() => {
        function mouseMove(e) {
            const rect = canvasRef.current.getBoundingClientRect();
            let x = e.clientX - rect.left;
            if (x > 0 && x < width) {
                paddleX.current = Math.min(Math.max(x - paddleWidth / 2, 0), width - paddleWidth);
            }
        }
        if (!gameOver && started) {
            canvasRef.current.addEventListener("mousemove", mouseMove);
        }
        return () => canvasRef.current?.removeEventListener("mousemove", mouseMove);
        // eslint-disable-next-line
    }, [gameOver, started]);

    // ** Touch move for paddle (MOBILE SMOOTHNESS) **
    useEffect(() => {
        function touchMove(e) {
            e.preventDefault();
            if (gameOver || !started) return;
            const rect = canvasRef.current.getBoundingClientRect();
            let x = e.touches[0].clientX - rect.left;
            if (x > 0 && x < width) {
                paddleX.current = Math.min(Math.max(x - paddleWidth / 2, 0), width - paddleWidth);
            }
        }
        if (!gameOver && started) {
            canvasRef.current.addEventListener("touchmove", touchMove, { passive: false });
        }
        return () => canvasRef.current?.removeEventListener("touchmove", touchMove);
        // eslint-disable-next-line
    }, [gameOver, started]);

    return (
        <div className="w-full flex flex-col items-center">
            <div className="relative w-[1000px] h-[560px] bg-black/40 rounded-xl shadow-xl mb-4 flex items-end overflow-hidden border border-primary/10 max-w-full mx-auto">
                <canvas
                    ref={canvasRef}
                    width={width}
                    height={height}
                    tabIndex={0}
                    style={{
                        outline: "none",
                        display: "block",
                        background: "linear-gradient(180deg, #0d0d0d 70%, #222e22 100%)",
                        borderRadius: "16px",
                        width: "100%",
                        height: "100%",
                        boxShadow: "0 0 24px #00FF8870",
                        cursor: started && !gameOver ? "none" : "pointer",
                        touchAction: "none", // important for mobile drag
                        WebkitUserSelect: "none",
                        userSelect: "none",
                    }}
                    onClick={() => !started && setStarted(true)}
                    onTouchStart={() => !started && setStarted(true)}
                />
                {!started && !gameOver && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none">
                        <div className="text-primary text-xl font-bold drop-shadow-lg animate-bounce">
                            Press <span className="bg-black/30 px-2 rounded">Space</span> or Tap to Start
                        </div>
                    </div>
                )}
                {gameOver && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                        <div className="text-primary text-xl font-bold mb-2 drop-shadow-lg animate-pulse">
                            {score === brickRowCount * brickColumnCount * 10
                                ? "You Win! 🎉"
                                : "Game Over!"}
                        </div>
                        <button
                            className="mt-2 bg-primary text-dark font-bold py-2 px-4 rounded shadow-lg hover:scale-105 transition-all"
                            onClick={() => {
                                setScore(0);
                                setGameOver(false);
                                setStarted(false);
                                initBricks();
                                ball.current = {
                                    x: width / 2,
                                    y: height - 30,
                                    dx: 2,
                                    dy: -2,
                                    speed: 2,
                                };
                                paddleX.current = (width - paddleWidth) / 2;
                            }}
                        >
                            Restart
                        </button>
                    </div>
                )}
            </div>
            <div className="text-primary font-bold text-lg mb-2">
                Score: {score}
            </div>
            <div className="text-white/50 text-xs text-center mb-2">
                <span className="inline-block mr-3">⬅️/➡️ or A/D to move</span>
                <span className="inline-block">Mouse/Touch = Paddle</span>
            </div>
        </div>
    );
}

// ErrorFallback component
export default function ErrorFallback() {
    return (
        <main className="min-h-screen w-full bg-gradient-to-br from-[#18181B]/1 via-[#1a222c]/1 to-[#252f3b]/1 flex flex-col items-center justify-center px-4 font-poppins">
            <h1 className="text-4xl md:text-6xl text-primary font-black drop-shadow mb-4 text-center">
                Oops! Something went wrong.
            </h1>
            <p className="text-white/70 text-lg md:text-2xl mb-8 text-center max-w-lg">
                Sorry, we couldn't load the page.<br />
                Looks like our digital wizards are taking a quick coffee break.
            </p>
            <BrickBreaker />
            <p className="text-white/50 text-sm text-center mt-4">
                Press <span className="bg-black/30 px-2 rounded">Space</span> or tap the game to start.<br />
                Use <span className="bg-black/30 px-2 rounded">A/D</span> or <span className="bg-black/30 px-2 rounded">←/→</span> to move.<br />
                Mouse or Touch to move paddle.<br />
                Have fun while we fix things behind the scenes!
            </p>
        </main>
    );
}