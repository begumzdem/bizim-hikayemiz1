let correctPassword = "aydin18";


console.log("Bizim hikayemiz başladı ❤️");



setInterval(()=>{


let heart=document.createElement("div");


heart.className="heart";


heart.innerHTML="❤️";


heart.style.left=Math.random()*100+"vw";


heart.style.fontSize=
Math.random()*30+15+"px";


heart.style.animationDuration=
Math.random()*5+3+"s";



document.body.appendChild(heart);



setTimeout(()=>{

heart.remove();

},8000);



},300);





let clickCount=0;



function showLove(){


clickCount++;


let text=document.getElementById("text");

let gallery=document.getElementById("gallery");



if(clickCount==1){


text.innerHTML=

"İyi ki varsın sevdiceğim seninle geçen her saniye bile benim için çok kıymetli seni herşeyden çok ama çok seviyorum ve sana benim gibi minik bir süpriz hazırladımm tıkla ve gör❤️<br><br>Sana küçük bir sürpriz hazırladım ✨";


}



else if(clickCount==2){


gallery.classList.add("active");


text.innerHTML=

"Birlikte biriktirdiğimiz güzel anılar 📸❤️";


}


}







let startDate =
new Date("2018-12-18 00:00:00");



function updateTimer(){


let now=new Date();


let difference=now-startDate;



let days=Math.floor(
difference/(1000*60*60*24)
);



let hours=Math.floor(
difference/(1000*60*60)%24
);



let minutes=Math.floor(
difference/(1000*60)%60
);



let seconds=Math.floor(
difference/1000%60
);



document.getElementById("timer").innerHTML=

days+" gün "+
hours+" saat "+
minutes+" dakika "+
seconds+" saniye ❤️";


}



setInterval(updateTimer,1000);


updateTimer();





function checkPassword(){

    let password =
    document.getElementById("password").value;


    if(password === correctPassword){

        document.getElementById("login").style.display="none";

    }

    else{

        document.getElementById("error").innerHTML =
        "Yanlış şifre ❤️";

    }

}