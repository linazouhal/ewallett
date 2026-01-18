import { Injectable } from '@nestjs/common';
import { promises as fs } from 'fs';
import * as path from 'path';

@Injectable()
export class UserService {
    filePath = path.join(process.cwd(),'src/user', 'data.json');

    async register(user:any){
        const data = await fs.readFile(this.filePath, 'utf-8');
        const exist= await this.finduserbyemail(user.email);
        const db=JSON.parse(data);
        if(exist){
            return{
                success:false,
                message:"user already exist"
            }

        }
        else{
            let newuser= await this.createuser(user,db.users.length+1);
            db.users.push(newuser);
            await fs.writeFile(this.filePath, JSON.stringify(db, null, 2));
            console.log("ok");
            return {
                success: true,
                message: "Inscription réussie"
            }
        }

    }



    async finduserbyemail(email) {
        const data = await fs.readFile(this.filePath, 'utf-8');
        const db=JSON.parse(data);
        console.log(db.users);
        return db.users.find((u)=>u.email===email);
    
    }

    async createuser(user,id){
       return{
            id:id,
            name:user.name,
            email:user.email,
            password:user.password,
            account:{
                numCompte:id+Date.now(),
                balance:0
            },
            transactions:[],
            cards:[],

        }
    }
    async login(email: string, password: string) {
  const data = await fs.readFile(this.filePath, 'utf-8');
  const db = JSON.parse(data);

  const user = db.users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return {
      success: false,
      message: 'Email ou mot de passe incorrect'
    };
  }

  return {
    success: true,
    message: 'Login réussi',
    user: user
  };
}
}
