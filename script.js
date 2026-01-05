var a = document.getElementById("slider");
var b = document.getElementById("PD");
var c = document.getElementById("PA");
var HasSlid = 0;
c.style.display = "none"

function ToCre(){
    a.style.transform = 'translateX(-300px)';
    b.style.display = "none"
    c.style.display = "block"
    a.style.transition = 'transform 0.5s ease';
}

function ToSi(){
    a.style.transform = 'translateX(0px)';
    a.style.transition = 'transform 1s ease';
    c.style.display = "none"
    b.style.display = "block"
}

function Slide(){
    if (HasSlid==0){
        ToCre();
        HasSlid=1;
    } else{
        ToSi();
        HasSlid=0;
    }
}