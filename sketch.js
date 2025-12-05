let time = 20;

//cloud color
let cf;
//floor color
let fc;
//cloud color
let cc;
//sky
let sc;
//moon
let smc;

  let cn = 0;
  let s = 0; 
  let dec = 0;
function setup() {
  createCanvas(400, 400);
  rectMode(CENTER);
  createCanvas(400, 400);
  //leaves
  c1 = color(96, 212, 63);// summer
  c2 = color(110, 64, 21); // fall
  c3 = color(189, 238, 255); // winter
  c4 = color(255, 189, 196);  // spring
  //floor
  f1 = color(21, 110, 21)// summer
  f2 = color(61, 82, 45)// fall
  f3 = color(20, 38, 25)// winter
  f4 = color(86, 179, 86)// spring
  //cloud
  cl1 = color(71, 234, 255)//summer
  cl2 = color(255, 255, 255)//fall
  cl3 = color(33, 31, 61)//winter
  cl4 = color(255, 255, 255)//spring
  //time of day
  d1 = color(71, 234, 255)//summer
  d2 = color(222, 151, 64)//fall
  d3 = color(33, 31, 61)//winter
  d4 = color(184, 255, 248)//spring
  //sun moon
  sm1 = color(255, 235, 82)//summer
  sm2 = color(222, 151, 64)//fall
  sm3 = color(255, 252, 227)//winter
  sm4 = color(255, 235, 82)//spring
}

function draw() {
  noStroke();
  frameRate(4);
  
  //sky
  if(cn == 0){
    dec = map(s, 0, time, 0, 1);
    sc = lerpColor(d1, d2, dec);
  }
  if(cn == 1){
    dec = map(s, 0, time, 0, 1);
    sc = lerpColor(d2, d3, dec);
  }
  if(cn == 2){
    dec = map(s, 0, time, 0, 1);
    sc = lerpColor(d3, d4, dec);
  }
  if(cn == 3){
    dec = map(s, 0, time, 0, 1);
    sc = lerpColor(d4, d1, dec);
  }
  
  background(sc);
  
  //sun moon
  if(cn == 0){
    dec = map(s, 0, time, 0, 1);
    smc = lerpColor(sm1, sm2, dec);
  }
  if(cn == 1){
    dec = map(s, 0, time, 0, 1);
    smc = lerpColor(sm2, sm3, dec);
  }
  if(cn == 2){
    dec = map(s, 0, time, 0, 1);
    smc = lerpColor(sm3, sm4, dec);
  }
  if(cn == 3){
    dec = map(s, 0, time, 0, 1);
    smc = lerpColor(sm4, sm1, dec);
  }
  fill(smc);
  circle(10,10,200);
  
  //cloud
  if(cn == 0){
    dec = map(s, 0, time, 0, 1);
    cc = lerpColor(cl1, cl2, dec);
    
  }
  if(cn == 1){
    dec = map(s, 0, time, 0, 1);
    cc = lerpColor(cl2, cl3, dec);
  }
  if(cn == 2){
    dec = map(s, 0, time, 0, 1);
    cc = lerpColor(cl3, cl4, dec);
  }
  if(cn == 3){
    dec = map(s, 0, time, 0, 1);
    cc = lerpColor(cl4, cl1, dec);
  }
  push();
  fill(cc);
  ellipse(375,70,200,50);
  ellipse(250,45,200,50);
  ellipse(50,150,200,50);
  ellipse(375,250,200,50);
  ellipse(275,225,200,50);
  pop();
  
  push();
  fill(46, 36, 27);
  rect(width/2, 325, 20, 300);
  pop();
  
  //lerping for floor
  if(cn == 0){
    dec = map(s, 0, time, 0, 1);
    fc = lerpColor(f1, f2, dec);
    
  }
  if(cn == 1){
    dec = map(s, 0, time, 0, 1);
    fc = lerpColor(f2, f3, dec);
  }
  if(cn == 2){
    dec = map(s, 0, time, 0, 1);
    fc = lerpColor(f3, f4, dec);
  }
  if(cn == 3){
    dec = map(s, 0, time, 0, 1);
    fc = lerpColor(f4, f1, dec);
  }
  
  push();
  fill(fc);
  ellipse(width/2, 500, 600, 400);
  pop();
  
  // timing for color changes, also ticks when to change color
  s++;
  if(s == time){
    s = 0;
    cn++;
    // print(cn);
    if(cn == 4){
      cn = 0;
    }
  }
  
  // repeated lerping leaves
  if(cn == 0){
    dec = map(s, 0, time, 0, 1);
    cf = lerpColor(c1, c2, dec);
    
  }
  if(cn == 1){
    dec = map(s, 0, time, 0, 1);
    cf = lerpColor(c2, c3, dec);
  }
  if(cn == 2){
    dec = map(s, 0, time, 0, 1);
    cf = lerpColor(c3, c4, dec);
  }
  if(cn == 3){
    dec = map(s, 0, time, 0, 1);
    cf = lerpColor(c4, c1, dec);
  }
   
  //leaves
  for (let i = 0; i < 160; i++) {
    push();
    let x1 = random(60,340);
    let y1 = random(50,200);
    let shapesize = random(10,30);
    fill(cf);
    rect(x1, y1, shapesize);
    pop(); }
    for (let i = 0; i < 20; i++) {
    push();
   let x2 = random(110,290);
    let y2 = random(0,50);
    let shapesize = random(10,30);
    fill(cf);
    rect(x2, y2, shapesize);
    pop(); }
  for (let i = 0; i < 20; i++) {
    push();
   let x2 = random(110,290);
    let y2 = random(200,250);
    let shapesize = random(10,30);
    fill(cf);
    rect(x2, y2, shapesize);
    pop(); }
}