import { LOCATION_INITIALIZED } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-bird-list',
  standalone: true,
  imports: [],
  templateUrl: './bird-list.component.html',
  styleUrl: './bird-list.component.css'
})
export class BirdListComponent {

birds = [ 
  {id:1, title: 'Woodpecker', description:"The biggest and the best!", location:"-21.32332", img:'yru.jpg'},
  {id:2, title: 'Wfsadfsad', description:"My goodness!", location:"32.4343", img:'yru.jpg'}
];

viewDetails(): void {
  alert('Viewing details for ${this.birds[0].description}')
}


}
