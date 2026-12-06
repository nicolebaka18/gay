function evidenzia(id){
    let testo=document.getElementById(id);
    testo.style.backgroundColor="#B08A45";
    setTimeout(function(){
        testo.style.backgroundColor="transparent";
    }, 2000);
}