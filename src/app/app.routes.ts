import { Routes } from '@angular/router';
import { Restaurant } from './restaurant/component/restaurant';
import { FoodCatalogue } from './food-catalogue/component/food-catalogue';
import { OrderSummary } from './order-summary/component/order-summary';

export const routes: Routes = [
 { path: '', pathMatch: 'full', redirectTo: 'restaurant' },
{ path: 'restaurant', component: Restaurant },
{path: 'food-catalogue/:id', component: FoodCatalogue},
 { path: 'orderSummary', component: OrderSummary } 
];
