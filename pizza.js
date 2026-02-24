let kosarLista = [];
let alapAr = 2000;

// Pizza kosárba helyezése
function kosarba(){
  let meret = Number(document.getElementById("meret").value);
  let szosz = Number(document.getElementById("szosz").value);
  let db = Number(document.getElementById("db").value);

  if(szosz == 0){
    alert("Válassz szószt!");
    return;
  }

  let feltetek = document.querySelectorAll("input[type=checkbox]");
  let feltetAr = 0;

  feltetek.forEach(f=>{
    if(f.checked){
      feltetAr += Number(f.value);
    }
  });

  let ar = (alapAr + meret + szosz + feltetAr) * db;

  kosarLista.push(ar);

  // Kosár frissítése
  kosarMegjelenit();

  // Összeg frissítése a rendelés oldalon
  document.getElementById("osszeg").innerText = ar;
}

// Kosár megjelenítése
function kosarMegjelenit(){
  let kosarDiv = document.getElementById("kosar");

  if(kosarLista.length == 0){
    kosarDiv.innerHTML = "A kosár üres";
    document.getElementById("vegosszeg").innerText = 0;
    return;
  }

  kosarDiv.innerHTML = "";

  let ossz = 0;

  kosarLista.forEach((ar,i)=>{
    kosarDiv.innerHTML += 
      `Pizza ${i+1}: ${ar} Ft 
       <button onclick="torol(${i})">X</button><br><br>`;
    ossz += ar;
  });

  document.getElementById("vegosszeg").innerText = ossz;
}

// Törlés a kosárból
function torol(index){
  kosarLista.splice(index,1);
  kosarMegjelenit();
}