import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Iprodects } from '../models/iprodects';
import { Observable } from 'rxjs';



@Injectable({
  providedIn: 'root',
})
export class ProductsWithApi {
  constructor( private http:HttpClient  ){

}

getAllProducts():Observable<Iprodects[]>{

return this.http.get<Iprodects[]>(`${environment.baseURl}/products`)
}
getProductById(param:number):Observable<Iprodects>{
  return this.http.get<Iprodects>(`${environment.baseURl}/products/${param}`)

}

search(vaule:string):Observable<Iprodects[]>{
  return  this.http.get<Iprodects[]>(`${environment.baseURl}/products?productName=${vaule}`)
}

addProduct(product: Iprodects): Observable<Iprodects> {
    return this.http.post<Iprodects>(`${environment.baseURl}/products`, product);
  }

}
