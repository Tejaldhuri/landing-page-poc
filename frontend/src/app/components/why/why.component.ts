import { Component, signal, ElementRef, AfterViewInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-why',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './why.component.html',
  styleUrls: ['./why.component.css']
})
export class WhyComponent implements AfterViewInit {

  @ViewChild('whySection') whySection!: ElementRef;

  startFloating = signal(false);
  startTextReveal = signal(false);
  startGraphics = signal(false);

  private hasTriggered = false;

  cards = signal([
    { src: 'assets/Why/Why_Illustration-1.svg', class: 'card-1' },
    { src: 'assets/Why/Why_Illustration-2.svg', class: 'card-2' }
  ]);

  ngAfterViewInit() {
    const el = this.whySection?.nativeElement;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          this.triggerReveal();
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
      }
    );

    setTimeout(() => {
      const rect = el.getBoundingClientRect();
      const isInView = rect.top <= window.innerHeight * 0.85;

      if (isInView) {
        this.triggerReveal();
      } else {
        observer.observe(el);
      }
    }, 150);
  }

  triggerReveal() {
    if (this.hasTriggered) return;
    this.hasTriggered = true;
    this.startGraphics.set(true);
    setTimeout(() => {
      this.startTextReveal.set(true);
    }, 400);

    setTimeout(() => {
      this.startFloating.set(true);
    }, 1200);
  }
}