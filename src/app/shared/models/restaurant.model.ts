export interface RestaurantModel {
    id: number;
    name: string;
    address?: string;
    city?: string;
    description?: string;

    image?: string; //UI only
}