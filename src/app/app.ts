import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GreetingComponent } from './greeting/greeting';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [GreetingComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'exercise-greeting-modern';
}
