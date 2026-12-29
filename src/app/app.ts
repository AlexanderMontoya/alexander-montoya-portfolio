import { Component, signal } from '@angular/core';
import { MontisTemplate } from './montis/montis-template';

@Component({
  imports: [MontisTemplate],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('alexander-montoya-portfolio');
}
