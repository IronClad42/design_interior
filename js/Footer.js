function loadComponent(id , file){
    fetch(file)
    .then((res) => res.text())
    .then(data =>{
        document.getElementById(id).innerHTML = data;
    })
    .catch(err =>
        console.log(` File Is Not Found ${file} :` , err)
    );
}

window.addEventListener("DOMContentLoaded" , () =>{
    loadComponent("Footer" , "/views/user/Footer.html")
});