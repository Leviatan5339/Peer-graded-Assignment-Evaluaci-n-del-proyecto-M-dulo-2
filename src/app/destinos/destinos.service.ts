import { Injectable } from '@angular/core'

export interface Destino {
  id: number
  nombre: string
  descripcion: string
}

// Servicio global: providedIn 'root' lo registra en el inyector raiz (DI global)
@Injectable({ providedIn: 'root' })
export class DestinosService {
  private destinos: Destino[] = [
    { id: 1, nombre: 'Uxmal', descripcion: 'Ciudad maya con la Piramide del Adivino.' },
    { id: 2, nombre: 'Chichen Itza', descripcion: 'Maravilla del mundo moderno en Yucatan.' },
    { id: 3, nombre: 'Celestun', descripcion: 'Reserva de la biosfera famosa por sus flamencos.' },
  ]

  obtenerTodos(): Destino[] {
    return this.destinos
  }

  obtenerPorId(id: number): Destino | undefined {
    return this.destinos.find((d) => d.id === id)
  }

  agregar(nombre: string): void {
    const limpio = (nombre || '').trim()
    if (!limpio) {
      return
    }
    const id = this.destinos.length ? Math.max(...this.destinos.map((d) => d.id)) + 1 : 1
    this.destinos.push({ id, nombre: limpio, descripcion: 'Destino agregado por el usuario.' })
  }
}