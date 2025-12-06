import { Component, signal } from '@angular/core';
import { Footer } from './component/footer/footer';
import { Header } from './component/header/header';
import { Prodects } from './component/prodects/prodects';
import { Parent } from "./component/parent/parent";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [Header, Footer, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Ecommerce-standalone');
}
