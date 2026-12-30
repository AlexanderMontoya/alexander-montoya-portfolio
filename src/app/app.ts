import { Component, signal } from '@angular/core';
import { SharedNavbar } from '@shared/components/shared-navbar/shared-navbar';
import { RouterOutlet } from '@angular/router';
import { SharedFooter } from '@shared/components/shared-footer/shared-footer';

@Component({
  imports: [SharedNavbar, RouterOutlet, SharedFooter],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  
}
