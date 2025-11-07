import { Component, Input } from '@angular/core';
import { imagens } from '../../models/enum/imagens';
import { Treino } from '../../models/treino.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-classic-train',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './classic-train.component.html',
  styleUrl: './classic-train.component.scss'
})
export class ClassicTrainComponent {

  @Input() DiasTreino: { dia: string; musculos: string; }[] = [

    { dia: '', musculos: '' },

  ];

  @Input() bodybuilderClassic: { classic: { enum: string } } = { classic: { enum: '' } };

}
