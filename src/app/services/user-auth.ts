import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserAuth {

  userSubj:BehaviorSubject<boolean>
  
  constructor(){
    this.userSubj=new BehaviorSubject<boolean>(false)
  }


  login(username:string,pass:string){
    let token="1234"
    localStorage.setItem('myToken',token)
    this.userSubj.next(true)
  }

  logout(){
    localStorage.removeItem('myToken')
    this.userSubj.next(false)
  }

  get loginAuth():boolean{
    return (localStorage.getItem('myToken'))?true:false
  }

  methodSubj(){
    return this.userSubj
  }
}

