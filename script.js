canvas = document.getElementById('myCanvas');
toolbox = canvas.getContext('2d');

toolbox.lineWidth = 10; //state
toolbox.strokeStyle = 'red';
toolbox.fiilStyle = 'blue';//state
toolbox.strokeStyle = 'red';//state

toolbox.fillRect(150,200,200,100);
toolbox.strokeRect (150,200,200,100);//action
toolbox.clearRect(245,245,10,10);
