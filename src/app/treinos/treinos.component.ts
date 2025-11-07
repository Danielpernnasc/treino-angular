import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { NavComponent } from './nav/nav.component';
import { ClassicTrainComponent } from './classic-train/classic-train.component';
import { OpenTrainComponent } from './open-train/open-train.component';
import { MensTrainComponent } from './mens-train/mens-train.component';
import { imagens } from '../models/enum/imagens';
import { NaturalTrainComponent } from './natural-train/natural-train.component';
import { CommonModule } from '@angular/common';

import { Treino } from '../models/treino.model';
import { TreinoService } from '../service/treino.service';

@Component({
  selector: 'app-treinos',
  standalone: true,
  imports: [
    NavComponent,
    ClassicTrainComponent,
    OpenTrainComponent,
    MensTrainComponent,
    NaturalTrainComponent,
    CommonModule
  ],
  templateUrl: './treinos.component.html',
  styleUrl: './treinos.component.scss'
})
export class TreinosComponent implements OnInit {


  @ViewChild('classicDetalhe', { static: true }) classicDetalhe!: TemplateRef<any>;
  @ViewChild('openDetalhe', { static: true }) openDetalhe!: TemplateRef<any>;
  @ViewChild('mensDetalhe', { static: true }) mensDetalhe!: TemplateRef<any>;
  @ViewChild('naturalDetalhe', { static: true }) naturalDetalhe!: TemplateRef<any>;


  treinos: Array<{

    titulo: string;
    resumo: string;
    detalhe: TemplateRef<any>;
    selector: string;
    categoria: string;
    diasTreino: { dia: string; musculos: string; }[];
  }> = [];

  cardExpandido: number | null = null;
  treinoSelecionado: number = 0;
  constructor(
    private service: TreinoService
  ) { }

  ngOnInit(): void {
    this.getTreinos();
    this.treinos = [
      {

        titulo: 'Classic Physique',
        resumo: 'Treino focado em proporção, simetria e estética clássica do fisiculturismo.',
        detalhe: this.classicDetalhe,
        selector: 'classic',
        categoria: 'Físico Clássico',
        diasTreino: [
          {
            dia: '',
            musculos: ''
          }
        ]
      },
      {

        titulo: 'Open Physique',
        resumo: 'Treino para atletas que buscam máximo volume e definição muscular.',
        detalhe: this.openDetalhe,
        selector: 'open',
        categoria: 'Físico Aberto',
        diasTreino: [
          {
            dia: '',
            musculos: ''
          }
        ]
      },
      {

        titulo: "Men's Physique",
        resumo: 'Treino voltado para físico atlético, com foco em tronco e definição.',
        detalhe: this.mensDetalhe,
        selector: 'mens',
        categoria: 'Físico Masculino',
        diasTreino: [
          {
            dia: '',
            musculos: ''
          }
        ]
      },
      {

        titulo: 'Natural Physique',
        resumo: 'Treino para atletas naturais, priorizando saúde e performance sem uso de substâncias.',
        detalhe: this.naturalDetalhe,
        selector: 'natural',
        categoria: 'Físico Natural',
        diasTreino: [
          {
            dia: '',
            musculos: ''
          }
        ]
      }
    ];
  }


  getTreinos() {
    this.service.getTreinos().subscribe({
      next: (res: Treino[]) => {

        this.treinos.forEach((treino, index) => {
          treino.diasTreino = (res[index]?.diasTreino || []).map(dia => ({
            dia: dia.diaSemana || '', // Map to the expected 'dia' property
            musculos: dia.grupoMuscular || '' // Map to the expected 'musculos' property
          }));
          console.log(treino.diasTreino, 'treino');
        });

      },
      error: (err: Treino[]) => {
        // Trate o erro aqui
      }
    });
  }

  getDetalheTemplate(categoria: string): TemplateRef<any> {
    switch (categoria) {
      case 'Classic Physique': return this.classicDetalhe;
      case 'Open Physique': return this.openDetalhe;
      case "Men's Physique": return this.mensDetalhe;
      case 'Natural Physique': return this.naturalDetalhe;
      default: return this.classicDetalhe;
    }
  }
  getSelector(categoria: string): string {
    switch (categoria) {
      case 'Classic Physique': return 'classic';
      case 'Open Physique': return 'open';
      case "Men's Physique": return 'mens';
      case 'Natural Physique': return 'natural';
      default: return 'classic';
    }
  }


  imageClassic = { classic: { enum: imagens.classic } };
  imageOpen = { open: { enum: imagens.open } };
  imageMens = { mens: { enum: imagens.mens } };
  imageNatural = { natural: { enum: imagens.natural } };

  expandirCard(i: number) { this.cardExpandido = this.cardExpandido === i ? null : i; }

}
