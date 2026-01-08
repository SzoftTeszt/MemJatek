// alert("Sziaaaaaaaaa")

const sor=6
const oszlop=4 
const palya= document.getElementById("palya")

function megfordit(){
    // this.style.backgroundImage ="url('./img/1.png')";
    this.style.backgroundImage =this.dataset.bgimg;
    this.classList.add("megforditva");
    setTimeout(elrejt,2000);
}

function elrejt(){
    let nyitott = document.getElementsByClassName("megforditva")
    console.log("elrejt",nyitott.length)
    while (nyitott.length){
        nyitott[0].style.backgroundImage=""
        nyitott[0].classList.remove("megforditva")
    }
}

// document.getElementsByClassName("cella")[0].onclick= megfordit
for (let j = 0; j < sor; j++) {
    let sorDiv =document.createElement("div")
    sorDiv.className="sor"

    for (let i = 0; i < oszlop; i++) {
        let cellaDiv = document.createElement("div")
        cellaDiv.onclick=megfordit
        cellaDiv.classList.add("cella")
        sorDiv.appendChild(cellaDiv)    
    }

    palya.appendChild(sorDiv)
}


for (let i = 1; i <= (sor*oszlop/2); i++) {
   for (let j = 0; j < 2; j++) {
         let x=Math.floor(Math.random()*sor)
         let y=Math.floor(Math.random()*oszlop)
         let aktCella=palya.children[x].children[y]
        //  if (!aktCella.style.backgroundImage)
        //                 // aktCella.style.backgroundImage =`url('./img/${i}.png')`
        //                 aktCella.style.backgroundImage ="url('./img/"+i+".png')"
         if (!aktCella.dataset.bgimg)
                        aktCella.dataset.bgimg =`url('./img/${i}.png')`                        
         else j--;
   } 
  
    
}