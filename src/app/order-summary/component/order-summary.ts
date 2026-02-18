import { Component } from '@angular/core';
import { OrderDto } from '../model/OrderDto';
import {ActivatedRoute, Router} from '@angular/router';
import {OrderSummaryService} from '../service/order-summary-service'
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-order-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-summary.html',
  styleUrls: ['./order-summary.css'],
})
export class OrderSummary {
  orderSummary?: OrderDto;
  obj: any;
  total?: any;
  showDialog: boolean = false;

  constructor(private route: ActivatedRoute, private orderService: OrderSummaryService, private router: Router, private cdr:ChangeDetectorRef) { }

  ngOnInit() {
    
    const data = this.route.snapshot.queryParams['data'];
    console.log("Order Sumamry " + data);
    this.obj = JSON.parse(data);

    this.orderSummary = {
    foodItemsList: this.obj.foodItemDto,  
    restaurant: this.obj.restaurantDto,
    userId: 3
  };
    this.total = this.orderSummary?.foodItemsList?.reduce(
   (accumulator, currentValue) => {
    const price = currentValue.price ?? 0;
    const quantity = currentValue.quantity ?? 0;
    return accumulator + (quantity * price);
  },
  0
) ?? 0;
  this.cdr.detectChanges();
  }



  saveOrder() {
    console.log("Invoke Save API")
    this.orderService.saveOrder(this.orderSummary)
      .subscribe({
      next: (response) => {
        console.log("Save API response:", response); 
        this.showDialog = true;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to save data:', err);
      },
      complete: () => console.log("Observable complete") // optional
    });
  }

  closeDialog() {
    this.showDialog = false;
    this.router.navigate(['/']); // Replace '/home' with the actual route for your home page
  }
  
}
