import { Component, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
})
export class AboutComponent implements AfterViewInit {
  ngAfterViewInit() {
    this.animate();
  }

  animate() {
    document
      .querySelectorAll('.fade-in, .slide-in-left, .slide-in-right')
      .forEach((el) => el.classList.add('animate'));
  }
}
