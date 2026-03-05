import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PoderesList } from './poderes-list/poderes-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PoderesList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('PioresPoderes');
}
