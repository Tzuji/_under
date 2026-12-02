let text = document.title;

function MovingTitle(){
    text = text.substring(1, text.length) + text.substring(0, 1);
    document.title = text;
}

setInterval(MovingTitle, 400);