import {ChangeDetectorRef, Component, OnInit, signal} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import {ApiFetch} from './api-fetch';
import {map} from 'rxjs';
import {NgForOf} from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ButtonModule, NgForOf],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  constructor(private apiFetch: ApiFetch, private cdr: ChangeDetectorRef) {
  }

  protected readonly title = signal('DSS-games');


  coffees: Array<any> = [];


  ngOnInit() {
    this.apiFetch.getData()
      .pipe(
        map((data: Array<any>) => data)
      )
      .subscribe(data => {
        this.coffees = data;
        this.cdr.detectChanges();
      });
  }

  isLink(str: string): boolean {
    const pattern = /^(https?:\/\/|www\.)[^\s]+$/i;
    return pattern.test(str);
  }


  getImage(coffeeImage: any): string {

    if (typeof coffeeImage === 'string' ) {
      return this.isLink(coffeeImage) ? coffeeImage : 'images/img.png'
    } else {
      return coffeeImage[0]
    }

  }

}
