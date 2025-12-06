import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserAuth } from '../services/user-auth';

export const authGuardGuard: CanActivateFn = (route, state) => {
    let userService=inject(UserAuth)
  let router=inject(Router)
  if(userService.loginAuth==true){

  return true;
} else{
    alert('You Must Login First')
    router.navigate(['/signup'])
    return false
  }

};
