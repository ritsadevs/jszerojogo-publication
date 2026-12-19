// Sprites: the session 3 game with pictures and animation, done in two ways.
// The player is animated by our own code (a list, a counter and setImage, called from player.move).
// The enemy is animated by the library (Draw.image with a list, and animate()).

Game.createGame();




/*  ------------------------  DECLARE VARIABLES  ------------------------  */

let speed = 4;
let player;
let enemy;
let coins = newList();   // the coins


//    ~~ ANIMATION DONE BY US ~~
let frames = ["img/sprites/pacman/1.png", "img/sprites/pacman/2.png", "img/sprites/pacman/3.png"];   // ~> the pictures, in order
let frame = 0;   // ~> the picture that is showing
let ticks = 0;   // ~> how many steps since the last change
//    ~~    ~~    ~~    ~~    ~~    ~~




/*  ------------------------  START FUNCTION  ------------------------  */
let start = function () {
  player = Draw.image(frames[0], { position: "center" });   // ~> starts on the first picture

  player.move = function (xSpeed, ySpeed) {
    player.x = player.x + xSpeed;
    player.y = player.y + ySpeed;
    animatePlayer();   // ~> each step moves the animation forward
  };


  //    ~~ ANIMATION DONE BY THE LIBRARY ~~
  enemy = Draw.image([                                       // ~> a list of pictures
    "img/sprites/ghosts/blinky.png",
    "img/sprites/ghosts/pinky.png",
    "img/sprites/ghosts/inky.png",
    "img/sprites/ghosts/clyde.png"
  ], { x: Game.width - 80, y: 50, speedX: 3, speedY: 2 });
  enemy.animate(250);                                        // ~> changes picture every 250 ms, by itself
  //    ~~    ~~    ~~    ~~    ~~    ~~


  //    ~~ COINS WITH A PICTURE ~~
  loop(5, function () {
    coins.add(Draw.image("img/sprites/other/apple.png", { position: "random", width: 16, height: 16 }));   // ~> an apple instead of the circle
  });
  //    ~~    ~~    ~~    ~~    ~~    ~~


  player.lives = 3;
  hideMessage();
};
/*  -------------------------------------------------------------------  */




/*  ------------------------  YOUR FUNCTIONS  ------------------------  */
//    ~~ ANIMATION DONE BY US: CHANGE PICTURE WHILE WALKING ~~
let animatePlayer = function () {
  ticks = ticks + 1;
  if (ticks === 6) {                   // ~> every 6 steps, change picture
    ticks = 0;
    frame = frame + 1;
    if (frame === frames.length) {     // ~> after the last one, back to the first
      frame = 0;
    }
    player.setImage(frames[frame]);
  }
};


//    ~~    ~~    ~~    ~~    ~~    ~~


let bounceEnemy = function () {
  if (enemy.x < 0) {
    enemy.speedX = -enemy.speedX;
  }
  if (enemy.x > Game.width - enemy.width) {
    enemy.speedX = -enemy.speedX;
  }
  if (enemy.y < 0) {
    enemy.speedY = -enemy.speedY;
  }
  if (enemy.y > Game.height - enemy.height) {
    enemy.speedY = -enemy.speedY;
  }
};


let catchCoin = function () {
  if (player.isTouching(coins)) {
    player.addScore(1);
    player.getTouching(coins).getNewPosition();
    enemy.speedX = enemy.speedX * 1.1;
    enemy.speedY = enemy.speedY * 1.1;
  }
};


let touchEnemy = function () {
  if (!player.isBlinking()) {
    if (player.isTouching(enemy)) {
      player.loseLife();
      player.blink(1000);
      if (player.lives === 0) {
        Game.stopGame();
        showMessage("GAME OVER\nCarrega em Enter");
      }
    }
  }
};


let restart = function () {
  Game.clear();
  Game.startGame(start);
};
/*  -------------------------------------------------------------------  */




/*  ------------------------  RUN FUNCTION  ------------------------  */
let run = function () {
  bounceEnemy();
  catchCoin();
  touchEnemy();
};
/*  -------------------------------------------------------------------  */




/*  -------------------------  CALL FUNCTIONS  --------------------------  */
Keyboard.onHold({
  up: function () { player.move(0, -speed); },
  down: function () { player.move(0, speed); },
  left: function () { player.flipX = true; player.move(-speed, 0); },     // ~> the picture faces left
  right: function () { player.flipX = false; player.move(speed, 0); }     // ~> the picture faces right
});

Keyboard.onDown({ enter: restart });




/*  ------------------------- DONT CHANGE THIS ------------------------  */
Game.startGame(start);
Game.onUpdate(run);
