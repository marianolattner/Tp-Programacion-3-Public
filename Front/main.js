const e = document.querySelector(".myForm").addEventListener("submit", handleSubmit);

function btnSweetAlert(parm){
    Swal.fire({
    title: parm.title,
    icon: parm.icon,
    draggable: true,
    isConfirmed: true
});  
}


function handleSubmit(e){
    e.preventDefault();
    let parm = {'title':'Ingrese por favor un nombre','icon':'error'};
    const inputText = e.target[0].value;
    if(inputText === ''){
        btnSweetAlert(parm);
    }else{
        localStorage.setItem("nombre",inputText);
        window.location.href = "http://127.0.0.1:5500/front/items.html";
    }
    
}

