import { Injectable } from "@angular/core";
import { API_URL_FOOD_CATALOGUE } from "../../constants/url";
import { HttpClient } from "@angular/common/http";
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable(
    {
        providedIn: 'root'
    }
)
export class FoodItemService {

    private API_URL = API_URL_FOOD_CATALOGUE + '/api/food-items/restaurant/';

    constructor(private httpClient : HttpClient ){}

    getFoodItemsByRestaurant(id:number): Observable<any> {
        return this.httpClient.get<any>(`${this.API_URL+id}`)
          .pipe(
            catchError(this.handleError)
          );
      }


    private handleError(error: any) {
        console.error('An error occurred:', error);
        return throwError(error.message || error);
      }

}