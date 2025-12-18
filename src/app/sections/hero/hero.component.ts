import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css'],
})
export class HeroComponent {
  scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  words = ['Développeuse Fullstack', 'freelance'];
  displayedText = '';
  currentWordIndex = 0;

  ngOnInit(): void {
    this.typeWords();
  }

  typeWords() {
    let currentChar = 0;
    const typeInterval = setInterval(() => {
      if (currentChar < this.words[this.currentWordIndex].length) {
        this.displayedText += this.words[this.currentWordIndex][currentChar];
        currentChar++;
      } else {
        clearInterval(typeInterval);
        setTimeout(() => {
          this.currentWordIndex =
            (this.currentWordIndex + 1) % this.words.length;
          this.displayedText = '';
          this.typeWords();
        }, 1000); // pause 1s entre les mots
      }
    }, 150); // vitesse d'écriture
  }
}
