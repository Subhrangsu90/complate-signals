import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CHAPTERS } from '@chapters/chapters';

@Component({
  imports: [RouterLink],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  protected readonly chapters = CHAPTERS;
}
