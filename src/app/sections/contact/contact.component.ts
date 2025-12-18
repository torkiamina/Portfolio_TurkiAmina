import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
})
export class ContactComponent {
  sending = false;
  success = false;

  submit(form: NgForm) {
    if (form.invalid) return; // vérifie la validité du formulaire

    this.sending = true;

    setTimeout(() => {
      this.sending = false;
      this.success = true;
      form.reset(); // réinitialise le formulaire
      setTimeout(() => (this.success = false), 3000);
    }, 2000);
  }
}
