import { Component } from '@angular/core';
import { HeroComponent } from './components/hero/hero.component';
import { BenefitsComponent } from './components/benefits/benefits.component';
import { WhyComponent } from './components/why/why.component';
import { SignupComponent } from './components/signup/signup.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeroComponent,
    BenefitsComponent,
    WhyComponent,
    SignupComponent
  ],
  template: `
    <app-hero/>
    <app-benefits/>
    <app-why/>
    <app-signup/>
  `
})
export class AppComponent {}