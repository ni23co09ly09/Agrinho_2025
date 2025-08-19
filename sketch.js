let personagem;
let cidadeX = 500; // Posição da cidade
let campoX = 100;  // Posição do campo

function setup() {
  createCanvas(800, 600);
  personagem = new Personagem(campoX, height / 2);
}

function draw() {
  background(220);

  // Desenhar o campo e a cidade
  drawCampo();
  drawCidade();

  // Mostrar e atualizar o personagem
  personagem.display();
  personagem.update();
}

function drawCampo() {
  // Céu
  fill(135, 206, 235);  // Cor do céu
  noStroke();
  rect(0, 0, width, height / 2);

  // Grama
  fill(34, 139, 34);  // Cor da grama
  rect(0, height / 2, width, height / 2);

  // Árvores
  drawArvore(150, height / 2 + 30);
  drawArvore(500, height / 2 + 50);
}

function drawArvore(x, y) {
  // Tronco
  fill(139, 69, 19);
  rect(x - 10, y, 20, 40);

  // Folhagem
  fill(0, 128, 0);
  ellipse(x, y - 20, 60, 60);
}

function drawCidade() {
  // Edifícios
  fill(169, 169, 169);
  rect(500, height / 3, 100, 150);  // Edifício 1
  rect(650, height / 3, 120, 180);  // Edifício 2

  // Janelas dos edifícios
  fill(255);
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      rect(510 + i * 30, height / 3 + 20 + j * 40, 20, 20);
    }
  }
}

class Personagem {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = 30;
    this.speed = 3;
  }

  // Exibe o personagem (representado por um círculo)
  display() {
    fill(255, 0, 0);  // Cor vermelha para o personagem
    ellipse(this.x, this.y, this.size, this.size);
  }

  // Atualiza a posição do personagem com base nas teclas pressionadas
  update() {
    if (keyIsDown(LEFT_ARROW) && this.x > campoX) {
      this.x -= this.speed; // Mover para a esquerda
    }
    if (keyIsDown(RIGHT_ARROW) && this.x < cidadeX) {
      this.x += this.speed; // Mover para a direita
    }
  }
}