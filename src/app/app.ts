import { Component } from '@angular/core';
import { Navbar } from './shared/navbar/navbar';
import { Home } from './features/home/home';
import { Footer } from './shared/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Navbar, Home, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}