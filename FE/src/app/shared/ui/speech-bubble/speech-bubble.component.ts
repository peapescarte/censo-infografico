import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { IGraphData } from '../../../model/interfaces/graph-data';
import { BubbleMessage } from '../../../model/interfaces/bubble-message';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-speech-bubble',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './speech-bubble.component.html',
  styleUrl: './speech-bubble.component.scss'
})

export class SpeechBubbleComponent implements OnChanges {
  @Input() graphData: IGraphData[] = [];
  @Input() messages: BubbleMessage = { moreA: '', moreB: '', equal: '' };

  message: string = '';
  messageColor: string = '';


  ngOnChanges(changes: SimpleChanges) {
    if (changes['graphData'] && this.graphData) {
      this.updateMessage();
    }
  }

  updateMessage() {
    const itemA = this.graphData.find(data => data.type === 'A');
    const itemB = this.graphData.find(data => data.type === 'B');
    const a = itemA?.value || 0;
    const b = itemB?.value || 0;
  
    if (a === 0 && b === 0) {
      this.message = 'Não há dados disponíveis';
      return;
    }
  
    const label = this.graphData.find(data => data.type === 'A')?.label || '';

    if (a > b) {
      this.messageColor = itemA?.color || '#00aabb'; // Cor para 'A'
    } else if (b > a) {
      this.messageColor = itemB?.color || '#00aabb'; // Cor para 'B'
    } else {
      this.messageColor = '#00aabb'; // Cor para igualdade
    }
  
    if (label.toLowerCase().includes('$')) {
      this.message = this.getSalaryDifferenceMessage(a, b);
    } else {
      this.message = this.getStandardDifferenceMessage(a, b);
    }
  }
  
  private getSalaryDifferenceMessage(a: number, b: number): string {
    if (a > b) {
      const difference = ((a - b) / b) * 100;
      return this.messages.moreA.replace('{percentage}', difference.toFixed(2));
    } else if (b > a) {
      const difference = ((b - a) / a) * 100;
      return this.messages.moreB.replace('{percentage}', difference.toFixed(2));
    } else {
      return this.messages.equal;
    }
  }
  
  private getStandardDifferenceMessage(a: number, b: number): string {
    const total = a + b;
  
    // Verifica se o total é zero para evitar divisão por zero
    if (total === 0) {
      return this.messages.equal;
    }
  
    // Verifica se um dos valores é zero para evitar Infinity
    if (a === 0) {
      return this.messages.moreB.replace('{percentage}', '100');
    } else if (b === 0) {
      return this.messages.moreA.replace('{percentage}', '100');
    }
  
    const percentageA = (a / total) * 100;
    const percentageB = (b / total) * 100;
  
    if (percentageA > percentageB) {
      const difference = percentageA - percentageB;
      return this.messages.moreA.replace('{percentage}', difference.toFixed(2));
    } else if (percentageB > percentageA) {
      const difference = percentageB - percentageA;
      return this.messages.moreB.replace('{percentage}', difference.toFixed(2));
    } else {
      return this.messages.equal;
    }
  }
}
