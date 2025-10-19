import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Triangulo } from 'src/app/Modelo/figura';
import { IonInput, IonButton, IonText, IonItem, IonContent, IonLabel, IonCardTitle, IonCardSubtitle, IonCardHeader, IonCard, IonCardContent } from "@ionic/angular/standalone";

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  standalone: true,
  imports: [IonCardContent, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonLabel, IonContent, IonItem, IonText, IonButton, IonInput, FormsModule, CommonModule],
})
export class TrianguloComponent implements OnInit {
  nombre: string = "";
  txtLado1: number = 0;
  txtLado2: number = 0;
  txtLado3: number = 0;
  perimetro = 0;
  triangulo = new Triangulo("triangulo", 0, 0, 0);

  constructor() {}

  ngOnInit() {}

  CalcularPerimetro() {
    this.triangulo.ladoA = this.txtLado1;
    this.triangulo.ladoB = this.txtLado2;
    this.triangulo.ladoC = this.txtLado3;
    this.perimetro = this.triangulo.calcularPerimetro();
  }

  perimetroValido() {
    return !isNaN(this.perimetro);
  }
}

