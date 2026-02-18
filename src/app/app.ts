import { Component, OnInit, signal, inject } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';

import { Header } from './header/components/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App{
  protected readonly title = signal('food-delivery-app');
  
  
}
