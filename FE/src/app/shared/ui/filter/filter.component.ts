import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import { MatFormField } from '@angular/material/select';
import { CommonModule } from '@angular/common';
import { IRetornoFiltro, ISelectedFilter } from '../../../model/interfaces/excel-data';

@Component({
  selector: 'app-filter',
  standalone: true,
  imports: [MatSelectModule, MatFormField, CommonModule],
  templateUrl: './filter.component.html',
  styleUrl: './filter.component.scss'
})
export class FilterComponent {
  @Input() selectorLabel: string = '';
  @Input() filterInfo: IRetornoFiltro = { filtroLabel: '', codigo: '', valores: [] };
  @Output() filterChange: EventEmitter<ISelectedFilter> = new EventEmitter();

  selectedValue: string = '';

  constructor() { 
    this.selectedValue = '-1';
  }

  changeFilter(event: MatSelectChange) {
    this.filterChange.emit({ filterLabel: this.filterInfo.filtroLabel, filterCode: this.filterInfo.codigo, filterValue: event.value });
  }
}
