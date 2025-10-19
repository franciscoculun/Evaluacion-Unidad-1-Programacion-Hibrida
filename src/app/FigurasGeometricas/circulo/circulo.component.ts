import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Circulo } from 'src/app/Modelo/figura';
import { IonInput, IonButton, IonText, IonLabel, IonItem, IonContent, IonCardContent, IonCardSubtitle, IonCardTitle, IonCard, IonCardHeader, IonHeader, IonTitle, IonToolbar } from "@ionic/angular/standalone";

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  standalone: true,
  imports: [IonCardHeader, IonCard, IonCardTitle, IonCardSubtitle, IonCardContent,
    IonContent, IonItem, IonLabel, IonButton, IonInput, FormsModule, CommonModule, IonText]
})
export class CirculoComponent  implements OnInit {
  nombre: string = "";
  txtRadio: number = 0;
  perimetro = 0;
  circulo = new Circulo("circulo", 0);

  constructor() { }

  ngOnInit() { }

  CalcularPerimetro(){
    this.circulo.radio = this.txtRadio
    this.perimetro = this.circulo.calcularPerimetro()
  }

  perimetroValido() {
    return !isNaN(this.perimetro)
  }
}
