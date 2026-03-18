import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Form } from './components/form/form';
import { Home } from './components/home/home';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Form,Home],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('realWork');
}
