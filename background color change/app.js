const btn = document.getElementById("btn")
const hexCode =document.getElementById("hexCode")
const rgbColor =document.getElementById("rgbColor")
function randomColor(){
    var letters = "0123456789ABCDEF"
    var color = "#"
    for(let i=0; i<6; i++){
        color +=letters[Math.floor(Math.random() * 16)]
    }
    return color;   
}
btn.onclick =function(){
document.body.style.backgroundColor = randomColor()
hexCode.innerHTML = randomColor()
}



