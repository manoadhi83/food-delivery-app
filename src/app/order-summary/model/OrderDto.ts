import { Restaurant } from "../../restaurant/component/restaurant"
import { FoodItem } from "../../shared/models/FoodItem"
import { User } from "../../shared/models/User"

export interface OrderDto {
     foodItemsList : FoodItem[],
     restaurant: Restaurant,
     userId: number
}