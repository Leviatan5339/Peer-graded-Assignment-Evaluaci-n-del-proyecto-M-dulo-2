import { Component } from '@angular/core'
import { Application, isAndroid } from '@nativescript/core'
import { Destino, DestinosService } from './destinos.service'

@Component({
  selector: 'Destinos',
  templateUrl: './destinos.component.html',
  standalone: false,
})
export class DestinosComponent {
  destinos: Destino[]
  plataforma = 'Esta no es una plataforma Android'

  // El servicio llega por inyeccion de dependencias global
  constructor(private servicio: DestinosService) {
    this.destinos = this.servicio.obtenerTodos()

    // Asignacion que solo ocurre cuando la app corre en Android
    if (isAndroid) {
      this.plataforma = 'Ejecutando en Android'
    }
  }

  agregar(nombre: string): void {
    this.servicio.agregar(nombre)
    this.destinos = this.servicio.obtenerTodos()
  }

  onDrawerButtonTap(): void {
    const sideDrawer: any = Application.getRootView()
    if (sideDrawer && sideDrawer.showDrawer) {
      sideDrawer.showDrawer()
    }
  }
}