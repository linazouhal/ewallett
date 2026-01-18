const btlog=document.body.querySelector("#Loginbtn");
const btsign=document.body.querySelector("#Signinbtn");

btlog.addEventListener("click",function(){
     setTimeout(() => {
        window.location.href = "/src/view/login.html";
      }, 1000);
});

btsign.addEventListener("click",function(){
     setTimeout(() => {
        window.location.href = "/src/view/signin.html";
      }, 1000);
})