function setup() {
  createCanvas (600, 400)
background('#301934') ;
 textSize(32);
  fill(255);
  stroke(0);
  strokeWeight(4);
text('make me disappear', 300, 200);
}


function draw() {

  fill(mouseX, 0, mouseY);
  ellipse(mouseX, mouseY, 200, 200, 200);
  fill(0, mouseY, mouseX);
  square(20, mouseX, mouseY);
}
