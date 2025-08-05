import { LOCATION_INITIALIZED } from '@angular/common';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-bird-list',
  standalone: true,
  imports: [],
  templateUrl: './bird-list.component.html',
  styleUrl: './bird-list.component.css'
})
export class BirdListComponent implements OnInit {

birds = [ 
  {id:1, title: 'Woodpecker', description:"The biggest and the best!", location:"-21.32332", img:'yru.jpg'},
  {id:2, title: 'Wfsadfsad', description:"My goodness!", location:"32.4343", img:'yru.jpg'}
];

ngOnInit(): void {
console.log("Bird List initialised!!")
}


viewDetails(title: string): void {
  alert('Viewing details for ${title}')
}


}
