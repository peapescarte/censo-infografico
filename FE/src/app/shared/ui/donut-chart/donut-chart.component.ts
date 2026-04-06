import { Component, Input, OnInit, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart } from 'chart.js/auto';
import { IGraphData } from '../../../model/interfaces/graph-data';

@Component({
    selector: 'app-donut-chart',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './donut-chart.component.html',
    styleUrls: ['./donut-chart.component.scss']
})
export class DonutChartComponent implements OnInit {
    @Input() title: string = '';
    @Input() secondaryTitle: string = '';
    @Input() graphData: IGraphData[] = [];

    public chart: any;
    public chartId: string = '';

    constructor() { }

    ngOnInit(): void {
        this.chartId = 'chart-' + Math.random().toString(36).substr(2, 9); // Gera um ID único
    }

    ngAfterViewInit(): void {
        this.createChart();
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['graphData'] && !changes['graphData'].firstChange) {
            this.updateChart();
        }
    }

    createChart() {
        const ctx = document.getElementById(this.chartId) as HTMLCanvasElement;
        
        // Verifica se o gráfico já existe e o destrói
        if (this.chart) {
            this.chart.destroy();
        }

        if (ctx) {
            this.chart = new Chart(ctx, {
                type: 'doughnut', // tipo de gráfico
                data: {
                    labels: this.graphData.map(data => data.label),
                    datasets: [{
                        label: 'Pescaria',
                        data: this.graphData.map(data => data.value),
                        backgroundColor: this.graphData.map(data => data.color),
                        hoverOffset: 4
                    }],
                },
                options: {
                    cutout: '65%', // Define o tamanho do buraco no centro do gráfico
                    responsive: false, // Desativa o redimensionamento automático
                    maintainAspectRatio: false, // Mantém a proporção do gráfico
                    plugins: {
                        legend: {
                            display: false, // Oculta a legenda
                            position: 'right',
                            align: 'center',
                            labels: {
                                color: 'black',
                                padding: 20,
                                usePointStyle: true,
                                pointStyle: 'circle',
                                font: {
                                    family: 'Work Sans',
                                    size: 18,
                                    style: 'normal',
                                    weight: 700
                                }
                            }
                        }
                    }
                }
            });
        }
    }

    updateChart() {
        if (this.chart) {
            console.log('fazendo update de:', this.graphData);
            this.chart.data.labels = this.graphData.map(data => data.label);
            this.chart.data.datasets[0].data = this.graphData.map(data => data.value);
            this.chart.data.datasets[0].backgroundColor = this.graphData.map(data => data.color);
            this.chart.update();
        }
    }

    getColor(label: string): string {
        const item = this.graphData.find(data => data.label === label);
        return item ? item.color : '#000'; // Retorna a cor correspondente ou preto como padrão
    }
}