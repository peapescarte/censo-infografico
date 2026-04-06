import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { FilterComponent } from './shared/ui/filter/filter.component';
import { DonutChartComponent } from './shared/ui/donut-chart/donut-chart.component';
import { IGraphData } from './model/interfaces/graph-data';
import { DataService } from './core/services/data.service';
import { BehaviorSubject, forkJoin, lastValueFrom, switchMap, take } from 'rxjs';
import { IAmbientePesca, IFiltros, IPescadores, IRetornoFiltro, ISalarios, ISelectedFilter } from './model/interfaces/excel-data';
import { FooterComponent } from './shared/ui/footer/footer.component';
import { GeneralInfoComponent } from './shared/general-info/general-info.component';
import { SpeechBubbleComponent } from './shared/ui/speech-bubble/speech-bubble.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    FilterComponent,
    DonutChartComponent,
    FooterComponent,
    GeneralInfoComponent,
    SpeechBubbleComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'pescarte-project';
  cidades: IRetornoFiltro = { filtroLabel: '', codigo: '', valores: [] };
  idades: IRetornoFiltro = { filtroLabel: '', codigo: '', valores: [] };
  cor: IRetornoFiltro = { filtroLabel: '', codigo: '', valores: [] };
  profissao: IRetornoFiltro = { filtroLabel: '', codigo: '', valores: [] };

  selectedFilters$ = new BehaviorSubject<ISelectedFilter[]>([]);

  graphDataPesca: IGraphData[] = [];
  stringTotalPescadores: string = '';
  stringVivemDaPesca: string = '';

  graphDataProfissao: IGraphData[] = [];
  stringSalarioMedio: string = '';
  stringProfissaoEscolhida: string = 'Profissão escolhida: Todas';

  graphDataAmbiente: IGraphData[] = [];
  
  constructor(
    private dataService: DataService,
  ) {
    this.subscribeToFilterChanges();
  }

  ngOnInit() {
    this.initializeData();
  }

  private subscribeToFilterChanges() {
    this.selectedFilters$
      .pipe(
        switchMap(filters => 
          forkJoin({
            ambiente: this.dataService.getAmbientePesca(filters),
            salarios: this.dataService.getSalarios(filters),
            pescadores: this.dataService.getPescadoresData(filters)
          })
        )
      )
      .subscribe({
        next: ({ ambiente, salarios, pescadores }) => {
          this.updateGraphData(ambiente, salarios, pescadores);
        },
        error: error => {
          console.error('Erro ao buscar dados:', error);
        },
        complete: () => {
          console.log('Subscription completa.');
        }
      });
  }

  private async initializeData() {
    try {
      const [resFilters, resPescadores, resSalarios, resAmbiente] = await Promise.all([
        lastValueFrom(this.dataService.getFilters().pipe(take(1))),
        lastValueFrom(this.dataService.getPescadoresData().pipe(take(1))),
        lastValueFrom(this.dataService.getSalarios().pipe(take(1))),
        lastValueFrom(this.dataService.getAmbientePesca().pipe(take(1)))
      ]);

      this.updateGraphData(resAmbiente, resSalarios, resPescadores);
      this.updateFilterData(resFilters);
    } catch (error) {
      console.error('Erro ao inicializar dados:', error);
    }
  }

  private updateGraphData(ambiente: IAmbientePesca, salarios: ISalarios, pescadores: IPescadores) {
    if (ambiente) {
      this.graphDataAmbiente = [
        { label: `Água salgada: ${ambiente.countAguaSalgada}`, color: '#FF6E00', value: ambiente.countAguaSalgada, type: 'A' },
        { label: `Água doce: ${ambiente.countAguaDoce}`, color: '#0064C8', value: ambiente.countAguaDoce, type: 'B' },
      ];
    }

    if (salarios) {
      this.graphDataProfissao = [
        { label: `Mulheres: R$ ${parseFloat(salarios.mediaRendimentoMulheres.toFixed(2))}`, color: '#FF6E00', value: parseFloat(salarios.mediaRendimentoMulheres.toFixed(2)), type: 'A' },
        { label: `Homens: R$ ${parseFloat(salarios.mediaRendimentoHomens.toFixed(2))}`, color: '#0064C8', value: parseFloat(salarios.mediaRendimentoHomens.toFixed(2)), type: 'B' },
      ];
      this.stringSalarioMedio = `Salário médio: R$ ${salarios.mediaTotalRendimento.toFixed(2)}`;
    }

    if (pescadores) {
      this.graphDataPesca = [
        { label: `Mulheres: ${pescadores.countMulheresPescadoras}`, color: '#FF6E00', value: pescadores.countMulheresPescadoras, type: 'A' },
        { label: `Homens: ${pescadores.countHomensPescadores}`, color: '#0064C8', value: pescadores.countHomensPescadores, type: 'B' },
      ];

      this.stringTotalPescadores = `Total de pescadores: ${pescadores.countTotalPescadores}`;
      this.stringVivemDaPesca = `Total de pessoas que vivem da pesca: ${pescadores.countVivemDaPesca}`;
    }
  }

  private updateFilterData(filters: IFiltros) {
    if (filters) {
      this.cidades = filters.cidades;
      this.idades = filters.idades;
      this.cor = filters.cor;
      this.profissao = filters.profissao;
    }
  }

  onFilterChange(event: ISelectedFilter) {
    const filters = this.selectedFilters$.getValue();
    const index = filters.findIndex(filter => filter.filterLabel === event.filterLabel);

    if (index !== -1) {
      filters[index] = event;
    } else {
      filters.push(event);
    }

    if(event.filterLabel === 'profissao') {
      this.stringProfissaoEscolhida = `Profissão escolhida: ${this.profissao.valores.find(profissao => profissao.id === event.filterValue)?.label}`;
    }

    // Emite o novo valor do array de filtros
    this.selectedFilters$.next(filters);
    console.log('Filtro selecionado:', event);
  }
}