// let Nom = document.getElementById('Nom');
// let prenom =document.getElementById('Prenom');
// let DN = document.getElementById('DN');
let Email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
let codeC = /^FR\d{5}[a-zA-Z]+$/;
let dateRegex = /^\d{2}\/\d{2}\/\d{4}$/;
let buttonEnvoyer = document.getElementById('button1');
let buttonAnnuler = document.getElementById('button2');
let MesChamps = document.querySelectorAll('.input');//onpeut traiter une nodelist comme un array ave le length
console.log(MesChamps);
let champVide = document.querySelectorAll('.td')


buttonEnvoyer.addEventListener('click', form)
function form(event) {//on peut utiliser un try and catch ici
   event.preventDefault();

   for (let i = 0; i < MesChamps.length; i++) {
      let verif = MesChamps[i];
      let vide = champVide[i];

      vide.innerHTML = "";

      if (verif.value.trim() === "" || verif.value === null) {
         vide.innerHTML = '<p class=" text-danger">veuillez renseigner cette case !</p>'
         //ajouter une classe pour champ invalide avec boostrap 
      } else if (verif.type === "email" && !Email.test(verif.value)) {//si la valeur de l'input n'est pas coforme au regex
         vide.innerHTML = '<p class=" text-danger">adresse email non valide ex: lililoulou@gmail.com</p>'// ca m'affiche ce message. et on reprend la meme logique our les autres

      } else if (verif.minLength > 0 && verif.value.trim().length < verif.minLength) {
         vide.innerHTML = '<p class=" text-danger"> Tu dois avoir aumoin ' + verif.minLength + ' caractères !</p>';


      } else if (verif.id === 'DN' && !dateRegex.test(verif.value)) {
         vide.innerHTML = '<p class=" text-danger"> Format incorrecte ex: JJ/MM/AAAA...</p>'
      } else if (verif.id === 'CC' && !codeC.test(verif.value)) {
         vide.innerHTML = '<p class=" text-danger">Le format est incorrect : il doit commencer par FR, suivi de 5 chiffres et de lettres.</p>'

      }else{
             let modal = document.getElementById('modal');
             modal.classList.remove('d-none');
             modal.classList.add('open-modal')

      } 

   }

  }

  buttonAnnuler.addEventListener('click', function(event){
     event.preventDefault();
     for(let i =0 ; i<MesChamps.length; i++){
      MesChamps[i].value ="";
      champVide[i].innerHTML="";
     }
  })

