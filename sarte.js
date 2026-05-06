const canvas = document.getElementById('myCat');
const sarte= canvas.getContext('2d');
const scale = 8;

function actwo(x, y, w, h, color){
    sarte.fillStyle = color; 
    sarte.fillRect(x * scale, y * scale, w * scale,  h * scale);
      
}

//Sunflower
actwo(3, 0, 2, 2, '#000');//left ear
actwo(7, 0, 2, 2, '#000');//rigth ear

//head
actwo(3, 2, 6, 5, '#000');

//face(inner)
actwo(4, 3, 4, 3, '#fff');

//Eyes
actwo(5, 4, 1, 1, '#000');
actwo(7, 4, 1, 1, '#000');

//nose
actwo(6, 5, 1, 1, '#ff69d4');

//Mouth
actwo(5, 6, 2, 1, '#000');
actwo(7, 6, 1, 1, '#000');
 
//Whiskers
actwo(2, 5, 2, 1, '#000');//left
actwo(9, 5, 2, 1, '#000');//right