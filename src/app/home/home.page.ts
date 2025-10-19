import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonSelect, SelectChangeEventDetail, IonSelectOption } from '@ionic/angular/standalone';
import { CirculoComponent } from "../FigurasGeometricas/circulo/circulo.component";
import { TrianguloComponent } from '../FigurasGeometricas/triangulo/triangulo.component';
import { IonSelectCustomEvent } from '@ionic/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, CirculoComponent, TrianguloComponent
    , IonSelect, IonSelectOption, CommonModule]
})
export class HomePage {
tipoFiguraGeometrica: string = ""

  constructor() {}

  esCirculo() { return this.tipoFiguraGeometrica === "circulo" }
  esTriangulo() { return this.tipoFiguraGeometrica === "triangulo" }

  manejarSeleccionFiguraGeometrica($event: IonSelectCustomEvent<SelectChangeEventDetail<any>>) {
    this.tipoFiguraGeometrica = $event.detail.value;
  }
}
