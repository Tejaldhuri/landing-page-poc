import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import {signUpService} from "../../service/signup.service"

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent implements OnInit {
  message: string | undefined;
  constructor( private signUpService:signUpService){

  }
  form = new FormGroup({
    name: new FormControl('',Validators.required),
    email: new FormControl('', [Validators.required, Validators.email])
  });

  visible = signal(false);

  ngOnInit() {
    setTimeout(() => this.visible.set(true), 500);
  }

 onSubmit() {
    if (this.form.valid) {
      this.signUpService.signup(this.form.value).subscribe({
        next: (res) => {
          this.message = "Coupon sent to your email!";
          alert(this.message)
          console.log(res);
          this.form.reset();
        },
        error: (err) => {
          this.message = err.error?.message || "Something went wrong";
           alert(this.message)
        }
      });
    } else {
      this.form.markAllAsTouched();
    }
  }
}