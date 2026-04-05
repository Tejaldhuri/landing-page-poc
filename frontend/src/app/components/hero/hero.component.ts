import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl, Validators, FormGroup } from '@angular/forms';
import {signUpService} from "../../service/signup.service"

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css'],
})
export class HeroComponent {
  constructor( private signUpService:signUpService){}
  form = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
  });
    message: string | undefined;

  cards = signal([
    'assets/Hero/Hero_Illustration_Card-2.svg',
    'assets/Hero/Hero_Illustration_Card-1.svg',
    'assets/Hero/Hero_Illustration_Card-3.svg',
    'assets/Hero/Hero_Illustration_Card-4.svg',
  ]);

  logos = [
    'assets/Logos/Cartoon_Network_logo.svg',
    'assets/Logos/Booking.com_logo.svg',
    'assets/Logos/Dropbox_logo.svg',
    'assets/Logos/Toshiba_logo.svg',
    'assets/Logos/Slack_logo.svg',
    'assets/Logos/Netflix_logo.svg',
    'assets/Logos/Spotify_logo.svg',
    'assets/Logos/CocaCola_logo.svg',
    'assets/Logos/RedBull_logo.svg',
  ];

  onSubmit() {
    if (this.form.valid) {
      this.signUpService.signup(this.form.value).subscribe({
        next: (res) => {
          this.message = "Coupon sent to your email!";
          alert(this.message)
          this.form.reset();
        },
        error: (err) => {
          this.message = err.error?.message || "Something went wrong";
           alert(this.message)
        }
      });
      this.form.reset();
    } else {
      this.form.markAllAsTouched();
    }
  }
}