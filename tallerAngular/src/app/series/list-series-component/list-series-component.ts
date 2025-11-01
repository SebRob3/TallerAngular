import { Component, OnInit } from '@angular/core';
import { Serie } from '../serie';
import { SerieService } from '../serie-service';

@Component({
  selector: 'app-list-series-component',
  standalone: false,
  templateUrl: './list-series-component.html',
  styleUrl: './list-series-component.css',
})
export class ListSeriesComponent implements OnInit {
  series: Array<Serie> = [];
  seasonAvg: number = 0;
  descriptionSerie: Serie | null = null;

  constructor(private serieService: SerieService) {}

  ngOnInit() {
    this.getSerieList();
  }

  getSerieList(): Array<Serie> {
    this.serieService.getSeries().subscribe((data) => {
      this.series = data;
      this.getSeasonAvg(this.series);
      this.updateImg(this.series);
    });
    return this.series;
  }

  getSeasonAvg(list: Array<Serie>): void {
    if (!Array.isArray(list)) { return; }
    let total = 0;

    list.forEach(element => {
      total += element.seasons;
    });

    this.seasonAvg = total/list.length;
  }

  getSelectedSerie(serie: Serie): void {
    this.descriptionSerie = serie;
  }

  updateImg(series: Array<Serie>): void {
    series.forEach(element => {
      if (element.id == 1) {
        element.image = "https://m.media-amazon.com/images/M/MV5BMTJiMzgwZTktYzZhZC00YzhhLWEzZDUtMGM2NTE4MzQ4NGFmXkEyXkFqcGdeQWpybA@@._V1_.jpg";
      } else if (element.id == 2) {
        element.image = "https://www.rockandpop.cl/wp-content/uploads/2022/02/Diseno-sin-titulo-2022-02-02T183404.097-768x432.jpg";
      } else if (element.id == 3) {
        element.image = "https://m.media-amazon.com/images/M/MV5BZTNlNjQ3YzUtYmI4MS00ZmZiLWI5NzYtZThhOTc1ZjIzNGIxXkEyXkFqcGc@._V1_.jpg";
      } else if (element.id == 4) {
        element.image = "https://beam-images.warnermediacdn.com/BEAM_LWM_DELIVERABLES/c8ea8e19-cae7-4683-9b62-cdbbed744784/85c5146fee333e2752e80dd23edef3310636fe39.jpg?host=wbd-images.prod-vod.h264.io&partner=beamcom";
      } else if (element.id == 5) {
        element.image = "https://variety.com/wp-content/uploads/2014/01/sherlock-season-3.jpg?w=1000&h=563&crop=1";
      } else if (element.id == 6) {
        element.image = "https://resizing.flixster.com/uxpwqSvCmeHA1OjCuxqNHVyWNKQ=/fit-in/705x460/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p15526450_b_h9_ak.jpg";
      }
    })
  }
}
