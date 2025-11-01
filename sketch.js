
let dancer;

function setup() {
  // no adjustments in the setup function needed...
  let canvas = createCanvas(windowWidth, windowHeight);
  canvas.parent("p5-canvas-container");

  // ...except to adjust the dancer's name on the next line:
  dancer = new AlyxDancer(width / 2, height / 2);
}

function draw() {
  // you don't need to make any adjustments inside the draw loop
  background(0);
  drawFloor(); // for reference only

  dancer.update();
  dancer.display();
}


class AlyxDancer {
  constructor(startX, startY, colorR, colorG, colorB) {
    this.x = startX;
    this.y = startY;
    this.f = 100;
    this.j = 0
    this.r = colorR;
    this.g = colorG;
    this.b = colorB;
    this.arm = 0;
    this.leg = 0;
    this.tail = 0;
    this.horn = 20;
    this.speed = 1
    this.pistol = 0;
    
  }
  update() {
    this.x += this.speed;
    this.y += sin(frameCount*0.05) * 2 ;
    
    this.f += sin(frameCount*0.05) * 0.5 ;
    this.j += sin(frameCount*0.05);
    this.arm = sin(frameCount * 0.1) * 30;
    this.leg = sin(frameCount * 0.15) * 20;
    this.tail = sin(frameCount * 0.1) * 10;
    this.pistol += 1
    if( this.x > 2*width/3 | this.x < width/3) {
      this.speed *= -1
    }
    if(keyIsPressed) {
      this.leg *= 1.5
    }
    
  }
  
  
   
  display() {
    this.r = map(this.f, 90, 110, 200, 50);
    this.g = map(this.f, 90, 110, 50, 200);
    this.b = map(this.f, 90, 110, 50, 200);
    
    

    push();
    translate(this.x, this.y);
      push()
    scale(0.5)
   
      fill(this.r, this.g, this.b);
      noStroke();
      //body
      circle(0, 0 - this.j, this.f );
      rect(0 - this.f/2, 0 - this.j, this.f);
      ellipse(0, 0 + this.f - this.j, this.f, this.f - 60);
      //head
      ellipse(0, 0 - 50 - this.j, this.f, this.f - 20)
      //eyes
      fill(255)
      ellipse(-15 - this.j/6, -60 - this.j, 10, 10);
      ellipse(15 + this.j/6, -60 - this.j, 10, 10);
      fill(0)
      ellipse(-15 - this.j/6, -60 - this.j, 8, 8);
      ellipse(15 + this.j/6, -60 - this.j, 8, 8);
      //eye brown
      noFill()
      stroke(50)
      strokeWeight(3)
      bezier(-25 - this.j/6, -70 - this.j, -15 - this.j/6, -80 - this.j, -10 - this.j/6, -60 - this.j, -5 - this.j/6, -70 - this.j)
      bezier(25 + this.j/6, -70 - this.j, 15 + this.j/6, -80 - this.j, 10 + this.j/6, -60 - this.j, 5 + this.j/6, -70 - this.j)
      //heart
      noStroke()
      fill("red")
      circle(10 - this.j/10,10 - this.j/4,10 + this.j/5);
      circle(20 + this.j/10,10 - this.j/4,10 + this.j/5);
      triangle(
        5 - this.j/5,12 - this.j/4,25 + this.j/5,12 - this.j/4,15,22 - this.j/4  + this.j/5
      )
      //mouth
      fill(255, 100, 100);
      arc(0, -50 - 3 * this.j/4, 30, 20, 0, PI);
    
      //hat
      fill("#795548")
      stroke("#250C03B7")
      
      rect(20 - this.f/2, -150 - this.j, this.f - 45, this.f - 50)
      ellipse(0, - 90 - this.j, this.f + 20, 30)
      ellipse(-3, - 150 - this.j, this.f - 46, 20)
      noStroke()
      rect(22 - this.f/2, -110 - this.j, this.f - 49, this.f - 90)
      //arms and legs
      fill(this.r, this.g, this.b);
      push();
      rotate(radians(this.arm * 0.15));
      rect(-this.f * 0.7, -30, 10, 60);
       //pistol
       push();
        translate(-this.f * 0.7 - 2, 26); 
        rotate(radians(this.pistol * 10));    
        fill("grey");
        rect(-2.5, 0, 5, 30); 
        rect(0, -3, 17, 8)
        noFill()
        strokeWeight(2)
        stroke("grey")
        rect(0, -3, 10, 15)
        rect(0, 7, 5,1)
        pop();
      pop();


      push();
      rotate(radians(this.arm));
      rect(this.f * 0.6, -30, 10, 60);
      pop();

      rect(-30, 100 + this.leg, 15, 50);
      rect(20, 100 - this.leg, 15, 50);
    
    //tongue
    if(keyIsPressed){
      fill("#CE514C")
      rect(-10,-this.j * 0.8 - 45,20,30)
      ellipse(0, -this.j * 0.8 - 15 , 20, 10)
      fill("#BF3934")
      rect(-1,-this.j * 0.8 - 45,2,30)
    }
    
        



  
    pop();
    //this.drawReferenceShapes()
    
   
    
  }
  drawReferenceShapes() {
    noFill();
    stroke(255, 0, 0);
    line(-5, 0, 5, 0);
    line(0, -5, 0, 5);
    stroke(255);
    rect(-100, -100, 200, 200);
    fill(255);
    stroke(0);
  }
}



