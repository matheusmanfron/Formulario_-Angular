import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-novo-componente',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './novo-componente.html',
  styleUrl: './novo-componente.css',
})
export class NovoComponente {

  formCadastro = new FormGroup({
    nome: new FormControl('', [
      Validators.required,
      Validators.minLength(3)
    ]),

    email: new FormControl('',[
      Validators.required,
      Validators.email
    ]),

    senha: new FormControl('', [
      Validators.required,
      Validators.minLength(6)
    ]),

    idade: new FormControl('',[
      Validators.required,
      Validators.min(18)
    ])
  });

  enviar(){
    if (this.formCadastro.invalid) {
      this.formCadastro.markAllAsTouched();
      return;
    }
    console.log(this.formCadastro.value);
  }

  get nome(){
    return this.formCadastro.get('nome');
  }

  get email(){
    return this.formCadastro.get('email');
  }

  get senha() {
    return this.formCadastro.get('senha')
  }

  get idade(){
    return this.formCadastro.get('idade')
  }
}
