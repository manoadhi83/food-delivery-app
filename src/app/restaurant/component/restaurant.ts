import { Component, OnInit } from '@angular/core';
import { RestaurantService } from '../service/restaurant.service';
import { Router, RouterModule } from '@angular/router';
import { RestaurantModel } from '../../shared/models/restaurant.model';
import { map } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-restaurant',
  imports: [CommonModule, RouterModule],
  templateUrl: './restaurant.html',
  styleUrls: ['./restaurant.css'],
})
export class Restaurant implements OnInit  {

  public restaurantList: RestaurantModel[] = [];

   ngOnInit() {
   this.getAllRestaurants();
  }

  constructor(private router: Router, private restaurantService: RestaurantService, private cdr: ChangeDetectorRef) { }

   getAllRestaurants() {


  
  this.restaurantService.getAllRestaurants()
  
    .pipe(
      map((restaurants: RestaurantModel[]) =>
        restaurants.map((r: RestaurantModel) => ({
          ...r,
          image: this.getRandomImage()
        }))
      )
    )
    .subscribe(restaurants => {
  console.log('Fetched restaurants:', restaurants);
  this.restaurantList = restaurants;
   this.cdr.detectChanges();
});
}
  getRandomNumber(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }


  getRandomImage(): string {
    const imageCount = 8; 
    const randomIndex = this.getRandomNumber(1, imageCount);
    return `${randomIndex}.jpg`; // Replace with your image filename pattern
  }

  onButtonClick(id: number) {
    this.router.navigate(['/food-catalogue', id]);
  } 


}
