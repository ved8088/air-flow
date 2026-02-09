
const canvas = document.getElementById("canvas") as HTMLCanvasElement;
const ctx = canvas.getContext("2d")!;

function resize(){
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resize();
window.addEventListener("resize", resize);

let isDrawing = false;
let lastX = 0;
let lastY = 0;

canvas.addEventListener("mousedown",(e) =>{
  isDrawing = true;
  lastX = e.clientX;
  lastY = e.clientY;
})

canvas.addEventListener("mousemove",(e)=>{
  if(!isDrawing) return;
 
  const x = e.clientX;
  const y = e.clientY;

  ctx.strokeStyle = "white";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";


  ctx.beginPath();
  ctx.moveTo(lastX,lastY);
  ctx.lineTo(x,y);
  ctx.stroke();

})