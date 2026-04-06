export interface IFiltro {
    id: string;
    label: string;
}

export interface IRetornoFiltro {
    filtroLabel: string;
    codigo: string;
    valores: IFiltro[];
}

export interface IFiltros {
    cidades: IRetornoFiltro;
    idades: IRetornoFiltro;
    cor: IRetornoFiltro;
    profissao: IRetornoFiltro;
}

export interface ISelectedFilter {
    filterLabel: string;
    filterCode: string;
    filterValue: string;
}

export interface IPescadores {
    countVivemDaPesca: number;
    countTotalPescadores: number;
    countMulheresPescadoras: number;
    countHomensPescadores: number;
}   

export interface ISalarios {
    mediaTotalRendimento: number;
    mediaRendimentoMulheres: number;
    mediaRendimentoHomens: number;
}

export interface IAmbientePesca {
    countAguaDoce: number;
    countAguaSalgada: number;
}