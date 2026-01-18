const inputmail=document.getElementById("mail");
const inputpassword=document.getElementById("password");
const inputname=document.getElementById("nom");
const inputconfirmerpassword=document.getElementById("confirmepassword");
const result=document.getElementById("result");
const submitbtn=document.getElementById("signinbtn");
const display=document.getElementById("display");
display.addEventListener("click",()=>{
    if(inputpassword.type==="password"){
        inputpassword.type==="text";
    }
    else{
        inputpassword.type==="password";
    }

});


submitbtn.addEventListener("click",submitfct);

async function submitfct() {
    result.textContent="Verification...";
    let nom=inputname.value;
    let email=inputmail.value;
    let password=inputpassword.value;
    let confimpassword=inputconfirmerpassword.value;
    if(nom===""||password===""||email===""||!(confimpassword===password)){
        result.textContent="Sign in incomplet";
        result.style.color="red";
        return;
    }
    let user={nom,email,password}
    try{
        let response= await fetch("http://localhost:3000/ewallet/signin",{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify(user),
        });
        const data=await response.json();
        if(data.success){
            result.textContent=data.message;
            sessionStorage.setItem("CurrentUser",JSON.stringify(data.user));
            window.location.href="/ewalletfront/src/Controller/Dashboard.js";
        }
        else{
            result.textContent=data.message;
            result.style.color="red";
        }
    }
    catch(error){
        console.log(error);
    }
    

}
