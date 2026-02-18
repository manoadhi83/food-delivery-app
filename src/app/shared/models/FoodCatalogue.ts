import { FoodItem } from "./FoodItem";
import { RestaurantModel } from "./restaurant.model"

export interface Foodcatalogue{
    foodItemDto:FoodItem[];
    restaurantDto:RestaurantModel | null;
}