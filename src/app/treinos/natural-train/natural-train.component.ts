import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-natural-train',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './natural-train.component.html',
  styleUrl: './natural-train.component.scss'
})
export class NaturalTrainComponent {
  @Input() DiasTreino: { dia: string; musculos: string; }[] = [

    { dia: '', musculos: '' },

  ];
  @Input() bodybuilderNatural: { natural: { enum: string } } = { natural: { enum: '' } };
}
