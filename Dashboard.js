const currentusersave = sessionStorage.getItem("sessionUser");
const trbody = document.querySelector("#transactionsbody");
const btntransferer=document.body.querySelector("#transferer");
const btnrecharger=document.body.querySelector("#recharger");
const btnpayer=document.body.querySelector("#payer");

if (!currentusersave) {
    window.location.href = "/src/view/signin.html";
} else {
    const currentuobj = JSON.parse(currentusersave);

    const wlcmsg = document.querySelector("#welcome_message");
    const bal = document.querySelector("#balance");

    wlcmsg.textContent = "Bienvenue " + currentuobj.name;
    bal.textContent = "Your balance : " + currentuobj.balance;

    

    currentuobj.transactions.forEach(transaction=> {
        const tr = document.createElement("tr");

        const tdDate = document.createElement("td");
        const tdDesc = document.createElement("td");
        const tdType = document.createElement("td");
        const tdMontant = document.createElement("td");

        tdDate.textContent = transaction.date;
        tdDesc.textContent = transaction.desc;
        tdType.textContent = transaction.type;
        tdMontant.textContent = transaction.amount;

        tr.appendChild(tdDate);
        tr.appendChild(tdDesc);
        tr.appendChild(tdType);
        tr.appendChild(tdMontant);

        trbody.appendChild(tr);
    });

    btntransferer.addEventListener("click",()=>{
        window.location.href="transferer.html";
    });
    btnrecharger.addEventListener("click",()=>{
        window.location.href="/src/view/recharger.html";
    });
    btnpayer.addEventListener("click",()=>{
        window.location.href="payer.html";
    });
}