import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-qualquer',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './qualquer.html',
  styleUrl: './qualquer.css',
})
export class Qualquer {
  formTest = new FormGroup({
    name: new FormControl(''),
    email: new FormControl(''),

  });
  submitForm(){
    console.log(this.formTest.value);
  }
}
