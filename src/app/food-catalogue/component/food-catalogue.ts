import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

import { Foodcatalogue } from '../../shared/models/FoodCatalogue';
import { FoodItem } from '../../shared/models/FoodItem';
import { FoodItemService } from '../service/food-item-service';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-food-catalogue',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './food-catalogue.html',
  styleUrls: ['./food-catalogue.css'],
})
export class FoodCatalogue {

  restaurantId: number;
  foodItemResponse: Foodcatalogue;
  foodItemCart: FoodItem[] = [];


  orderSummary: Foodcatalogue;

  constructor(private route: ActivatedRoute, private foodItemService: FoodItemService, private router: Router, private cdr: ChangeDetectorRef) {
  }

  ngOnInit() {

    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (!id) {
        return; // or handle error / redirect
      }
 
  this.restaurantId = +id;
});

    this.getFoodItemsByRestaurant(this.restaurantId);
    
  }

  getFoodItemsByRestaurant(restaurant: number) {
   this.foodItemService.getFoodItemsByRestaurant(restaurant)
  .subscribe((data: Foodcatalogue) => {
     console.log('Fetched Food Items:', data);
    this.foodItemResponse = data;
    this.cdr.detectChanges();
  });
  }

  increment(food: any) {
    food.quantity++;
    const index = this.foodItemCart.findIndex(item => item.id === food.id);
    if (index === -1) {
      // If record does not exist, add it to the array
      this.foodItemCart.push(food);
    } else {
      // If record exists, update it in the array
      this.foodItemCart[index] = food;
    }
  }

  decrement(food: any) {
    if (food.quantity > 0) {
      food.quantity--;

      const index = this.foodItemCart.findIndex(item => item.id === food.id);
      if (this.foodItemCart[index].quantity == 0) {
        this.foodItemCart.splice(index, 1);
      } else {
        // If record exists, update it in the array
        this.foodItemCart[index] = food;
      }

    }
  }

  onCheckOut() {
    this.foodItemCart;
    this.orderSummary = {
      foodItemDto: [],
      restaurantDto: null
    }
    this.orderSummary.foodItemDto = this.foodItemCart;
    this.orderSummary.restaurantDto = this.foodItemResponse.restaurantDto;
    this.router.navigate(['/orderSummary'], { queryParams: { data: JSON.stringify(this.orderSummary) } });
  }


}
