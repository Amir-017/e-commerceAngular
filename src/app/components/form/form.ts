import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form {
myForm = new FormGroup({
  name : new FormControl('',[Validators.minLength(3),Validators.maxLength(20),Validators.required]),
  email : new FormControl('',[Validators.email,Validators.required]),
  password : new FormControl('',[Validators.minLength(3),Validators.maxLength(20),Validators.required]),
})


submit(){
  console.log(this.myForm.value.name);
  console.log(this.myForm.value.email);
  console.log(this.myForm.value.password);
  console.log(this.myForm.invalid);
  console.log(this.myForm.get('name')?.errors);
console.log('finish');

}
}
