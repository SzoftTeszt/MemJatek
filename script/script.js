// alert("Sziaaaaaaaaa")

const sor=2
const oszlop=3 
const palya= document.getElementById("palya")
let kattintasSzam=0;
const maxKatt=Math.floor((sor*oszlop)*2)

let idozito;

function vesztes(){
    clearInterval(idozito)
    let cellak=document.getElementsByClassName("cella")

    for (const cella of cellak) {
        //   cella.classList.add("szurke")
          cella.onclick=null
          cella.style.backgroundImage=cella.dataset.bgimg
    }
     let gratula = document.createElement("h2")
     gratula.innerHTML="Vesztettél! Sajnos ez most nem jött össze! F5 - Új játék!"
     document.getElementById("uzenet").appendChild(gratula)
    
}

function megfordit(){
    // this.style.backgroundImage ="url('./img/1.png')";
    document.getElementById("kattintas").innerHTML=`${maxKatt-++kattintasSzam} kattintásod maradt!`
    if ((kattintasSzam)==maxKatt) 
        {
            vesztes()
            return
        } 

    let nyitott = document.getElementsByClassName("megforditva")


      if (nyitott.length==2) {
        clearInterval(idozito)
        elrejt()
        this.style.backgroundImage =this.dataset.bgimg;
        this.classList.add("megforditva");
        if (!idozito) idozito=setTimeout(elrejt,2000);
    }

    if (nyitott.length<2){
        this.style.backgroundImage =this.dataset.bgimg;
        this.classList.add("megforditva");
        if (nyitott.length==2) {
            if (nyitott[0].dataset.bgimg==nyitott[1].dataset.bgimg)
            {
                nyitott[1].classList.add("szurke")
                nyitott[1].onclick=null
                nyitott[1].classList.remove("megforditva")

                nyitott[0].classList.add("szurke")
                nyitott[0].onclick=null
                nyitott[0].classList.remove("megforditva")
                // clearInterval(idozito)
                // Győzelem

                if (document.getElementsByClassName("szurke").length==(sor*oszlop))
                {
                    // alert("Te vagy a Föld legnagyobb Istene! Győztél!!!")
                    let gratula = document.createElement("h2")
                    gratula.innerHTML="Te vagy a Föld legnagyobb Istene! Győztél!!! F5 - Új játék!"
                    document.getElementById("uzenet").appendChild(gratula)

                }

            }
            else {
                if (!idozito) idozito=setTimeout(elrejt,2000);
            }
        }
        else 
        {
            if (!idozito) idozito=setTimeout(elrejt,2000);
        }
        
    }
  
}

function elrejt(){

    let nyitott = document.getElementsByClassName("megforditva")
    console.log("elrejt",nyitott.length)
    while (nyitott.length){
        nyitott[0].style.backgroundImage=""
        nyitott[0].classList.remove("megforditva")
    }
    idozito=null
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

document.getElementById("kattintas").innerHTML=`${maxKatt} kattintásod maradt!`