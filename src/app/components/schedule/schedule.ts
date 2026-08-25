import { Component } from '@angular/core';

interface ScheduleItem {
  time: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-schedule',
  imports: [],
  templateUrl: './schedule.html',
  styleUrl: './schedule.css',
})
export class Schedule {
  protected readonly scheduleItems: ScheduleItem[] = [
    {
      time: '06h00',
      title: 'Concentração',
      description: 'Recepção dos cavaleiros e amazonas com café da manhã comunitário.',
    },
    {
      time: '07h00',
      title: 'Largada',
      description: 'Saída oficial do cortejo pelas estradas que cercam Cangaia.',
    },
    {
      time: '12h00',
      title: 'Almoço de Confraternização',
      description: 'Comida típica e música ao vivo para reunir famílias e amigos.',
    },
    {
      time: '15h00',
      title: 'Encerramento com Show',
      description: 'Apresentações culturais para fechar mais uma edição com chave de ouro.',
    },
  ];
}
