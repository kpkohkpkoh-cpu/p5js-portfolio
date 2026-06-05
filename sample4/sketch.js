let t = 0;

function setup() {
  createCanvas(600, 400);
  stroke(0);
  strokeWeight(2);
}

function draw() {
  background(220);

  let move1 = sin(t) * 20;
  let color1 = 200 + sin(t) * 55;
  let size1 = 100 + sin(t * 2) * 15;

  fill(color1, 100, 100);
  rect(50, 80 + move1, 200, 200);

  fill(255);
  ellipse(150, 180 + move1, size1, size1);

  fill(100, 0, 0);
  triangle(120, 190 + move1, 180, 190 + move1, 150, 140 + move1);

  let move2 = cos(t) * 15;
  let color2 = 150 + cos(t) * 50;
  let size2 = 70 + sin(t * 3) * 10;

  fill(100, color2, 200);
  rect(300, 100 + move2, 150, 150);

  fill(255);
  ellipse(375, 175 + move2, size2, size2);

  fill(0, 0, 100);
  triangle(350, 180 + move2, 400, 180 + move2, 375, 150 + move2);

  let move3 = sin(t * 1.5) * 10;
  let color3 = 150 + sin(t) * 40;
  let size3 = 40 + cos(t * 2) * 8;

  fill(150, color3, 150);
  rect(480, 150 + move3, 100, 100);

  fill(255);
  ellipse(530, 200 + move3, size3, size3);

  fill(0, 100, 0);
  triangle(520, 205 + move3, 540, 205 + move3, 530, 185 + move3);

  t += 0.03;
}

function keyPressed() {
  if (key === 's') {
    saveGif('abstract_animation', 5);
  }
}