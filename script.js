//recupero i dati dal server

axios.get('https://boolean-teachers.github.io/mock/api/members/').then(risposta =>{

    const teamMembers = risposta.data ; //trovo l'array di oggetti e lo contollo in console
    console.log(teamMembers) ;

   //richiamo l'elemento dalla pagina

const listElement = document.querySelector(".team-member")

let listHTML = "";      //dichiaro la variabile vuota 

for (i=0 ; i<teamMembers.length; i++) {  //avvio il ciclo for che per ogni elemento dell'array
    const teamMember = teamMembers[i] ;
    console.log(teamMember) ;   // controllo il singolo membro

    const htmlElement = `<div class="card" style="width: 18rem;">
                                <img src="${teamMember.img}" class="card-img-top" alt="${teamMember.name}">
                                <div class="card-body">
                                    <h5 class="card-title">${teamMember.name}</h5>
                                    <p class="card-text">${teamMember.role}</p>
                                </div>
                            </div>`;   //spezzone di codice 

  listHTML += htmlElement ;  /*concatenazione della stringa vuota del contenuto vero e proprio dove listHTML
                                mi serve per riempirla del contenuto "htmlElement", e sarà quella che utilizzerò con 
                                l'innerHTML*/

  console.log(teamMember) ;
} ;
    listElement.innerHTML= listHTML ; // stampa in pagina dove vado a innestare l'HTML (listHTML)
}) ;
    
    

