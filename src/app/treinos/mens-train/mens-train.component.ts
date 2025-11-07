import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-mens-train',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './mens-train.component.html',
  styleUrl: './mens-train.component.scss'
})
export class MensTrainComponent {
  @Input() DiasTreino: { dia: string; musculos: string; }[] = [

    { dia: '', musculos: '' },

  ];
  @Input() bodybuilderMens: { mens: { enum: string } } = { mens: { enum: '' } };

}
