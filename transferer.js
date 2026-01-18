const currentu = JSON.parse(sessionStorage.getItem("sessionUser"));
import { verifyUser } from "../modele/data.js";


   
function handletransfer(currentu){
    return new Promise((resolve,reject)=>{
       if(verifyUser(currentu.email, currentu.password)){
        resolve("user "+currentu.name+" existe");
       }
       else{
        reject("user n'existe pas");
       }
    } )}

    handletransfer(currentu)
    .then ((message)=>console.log(message))
    .catch ((error)=>console.error(error));