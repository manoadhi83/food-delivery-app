import { Injectable  } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable, throwError } from "rxjs";
import { catchError } from "rxjs/operators";
import {API_URL_RESTAURANT} from "../../constants/url";


@Injectable({
    providedIn: 'root'
})
export class RestaurantService {

    private apiURL = API_URL_RESTAURANT + '/api/restaurants';

    constructor(private http: HttpClient) { }

     getAllRestaurants(): Observable<any> {
    return this.http.get<any>(`${this.apiURL}`)
      .pipe(
        catchError(this.handleError)
      );
  }

  private handleError(error: any) {
    console.error('An error occurred:', error);
    return throwError(error.message || error);
  }
}