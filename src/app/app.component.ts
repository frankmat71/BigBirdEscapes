import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BirdListComponent } from './bird-list/bird-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, BirdListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'FrankBird';
}

