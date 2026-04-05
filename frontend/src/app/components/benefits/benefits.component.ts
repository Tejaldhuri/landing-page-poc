import { Component, signal, OnInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-benefits',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './benefits.component.html',
  styleUrls: ['./benefits.component.css']
})
export class BenefitsComponent implements OnInit {
  visible = signal(false);
  @ViewChild('benefitsSection') section!: ElementRef;


  benefits = signal([
    {
      title: 'Keep tasks in one place',
      desc: 'Save time, avoid losing work and information, delegate, and track tasks to stay on schedule.',
      icon: 'assets/Benefits/Benefits_Icon_Track.svg'
    },
    {
      title: 'Prioritize your work',
      desc: 'Tracking tasks allows everyone to understand which are more important or require more time, so',
      icon: 'assets/Benefits/Benefits_Icon_Priotitize.svg'
    },
    {
      title: 'Improve collaboration',
      desc: 'Tracking tasks allows everyone to understand which are more important or require more time, so',
      icon: 'assets/Benefits/Benefits_Icon_Collaborate.svg'
    }
  ]);

  ngOnInit() {
    setTimeout(() => this.visible.set(true), 150);
  }

  
}