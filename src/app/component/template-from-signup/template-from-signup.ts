import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormGroup, FormsModule } from '@angular/forms';
import { Iuser } from '../../models/iuser';
import { SignUp } from '../../services/sign-up';
import { UserAuth } from '../../services/user-auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-template-from-signup',
  imports: [FormsModule,CommonModule],
  templateUrl: './template-from-signup.html',
  styleUrl: './template-from-signup.css',
})
export class TemplateFromSignup {
u:Iuser={} as Iuser
isUserLogged:boolean=false

constructor(private userService:SignUp ,private Auth:UserAuth,private router: Router){
// this.u = {
//   name:'ali',
//   email:'email',
//   password:'pass'
// }

this.isUserLogged=this.Auth.loginAuth

}

login(){
this.Auth.login("ali","1233")
this.isUserLogged=this.Auth.loginAuth
}

logout(){
this.Auth.logout()
this.isUserLogged=this.Auth.loginAuth
}

AddUser(){
  this.userService.AddNewUser(this.u).subscribe((data)=>{
    console.log(data);

      this.router.navigate(['/products']);
  })
}
}
