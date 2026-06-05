let x = 0;
let y = 0;

let baseY = 0;
let vy = 0;

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(220);

  if (keyIsDown(LEFT_ARROW)) {
    x -= 3;
  }
  if (keyIsDown(RIGHT_ARROW)) {
    x += 3;
  }

  y = y + vy;
  vy = vy + 0.5;

  if (y > baseY) {
    y = baseY;
    vy = 0;
  }

  push();
  translate(x, y);

  noStroke();
  fill(60,120,180);
  rect(200,260,200,160);

  fill(255,220,180);
  ellipse(300,240,60,40);

  fill(255,220,180);
  stroke(0);
  strokeWeight(3);
  ellipse(300,180,180,180);

  fill(60,30,10);
  arc(300,150,180,140,PI,TWO_PI);

  noStroke();
  fill(220,40,40);
  rect(220,115,160,20);
  rect(250,75,100,45);

  fill(255);
  stroke(0);
  strokeWeight(2);
  ellipse(265,175,40,25);
  ellipse(335,175,40,25);

  fill(0);
  ellipse(265,175,12,12);
  ellipse(335,175,12,12);

  noFill();
  stroke(0);
  strokeWeight(3);
  ellipse(265,175,50,35);
  ellipse(335,175,50,35);
  line(290,175,310,175);

  strokeWeight(3);
  line(245,150,285,150);
  line(315,150,355,150);

  noFill();
  strokeWeight(2);
  arc(300,195,20,15,0,PI);

  strokeWeight(3);
  arc(300,215,50,25,0,PI);

  pop();
}

function mousePressed() {
  if (y === baseY) {
    vy = -10;
  }
}

function keyTyped() {
  if (key === 'p') {
    saveGif("myCharacter", 5);
  }
}