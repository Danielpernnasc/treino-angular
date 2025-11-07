import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';


@Component({
  selector: 'app-open-train',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './open-train.component.html',
  styleUrl: './open-train.component.scss'
})
export class OpenTrainComponent implements OnInit {


  @Input() bodybuilderOpen: { open: { enum: string } } = { open: { enum: '' } };
  @Input() DiasTreino: { dia: string; musculos: string; }[] = [

    { dia: '', musculos: '' },

  ];
  ngOnInit() {

  }





}
