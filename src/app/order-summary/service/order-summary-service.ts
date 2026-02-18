import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { API_URL_ORDER } from "../../constants/url";
import { Observable, throwError } from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class OrderSummaryService {
private API_URL = API_URL_ORDER + '/api/orders';

  constructor(private httpClient : HttpClient ){}

  saveOrder(data: any):Observable<any>  {
    console.log("Invoking POST API : " +  JSON.stringify(data))
    return this.httpClient.post<any>(this.API_URL, data)
    ;
  }

  private handleError(error: any) {
    console.error('An error occurred:', error);
    return throwError(error.message || error);
  }
}