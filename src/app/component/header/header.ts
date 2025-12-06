import { Component } from '@angular/core';
// import { Prodects } from '../prodects/prodects';
import { RouterModule } from '@angular/router';
import { UserAuth } from '../../services/user-auth';

@Component({
  selector: 'app-header',
  imports: [RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

  isUserLogged:boolean=false
  constructor(private auth:UserAuth){
  this.auth.methodSubj().subscribe((data)=>{ this.isUserLogged=data })
  }

}
