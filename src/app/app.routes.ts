import { Routes } from '@angular/router';
import { Notfound } from './component/notfound/notfound';
import { Parent } from './component/parent/parent';
import { Testhome } from './component/testhome/testhome';
import { ProductDetails } from './component/product-details/product-details';
import { TemplateFromSignup } from './component/template-from-signup/template-from-signup';
import { authGuardGuard } from './Gaurds/auth-guard-guard';
import { Prodects } from './component/prodects/prodects';
import { InsertProduct } from './component/insert-product/insert-product';


export const routes: Routes = [

{path:'',redirectTo:'home',pathMatch:'full'},

{path:'home',component:Testhome,title:'home page'},

{path:'products',component:Parent,title:'products',canActivate:[authGuardGuard]},

{path:'products/:idFromDB',component:ProductDetails},

{path: 'insertproduct', component:InsertProduct, canActivate: [authGuardGuard]},

{path:'signup',component:TemplateFromSignup},


{path:'**',component:Notfound}


];
