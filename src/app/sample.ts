import { Component, signal } from '@angular/core';

@Component({
  selector: 'ngx-counter-sample',
  templateUrl: './sample.html',
  styleUrl: './sample.scss',
})
export class CounterSample {
  protected readonly answer = signal<number | null>(null);
}
