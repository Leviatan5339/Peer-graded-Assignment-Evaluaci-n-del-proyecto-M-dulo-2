import { Injectable } from '@angular/core'

export interface Destino {
  id: number
  nombre: string
  descripcion: string
  categoria?: string
  favorito?: boolean
}

// Servicio global: providedIn 'root' lo registra en el inyector raiz (DI global)
@Injectable({ providedIn: 'root' })
export class DestinosService {
  private destinos: Destino[] = [
    { id: 1, nombre: 'Uxmal', descripcion: 'Ciudad maya con la Piramide del Adivino.' },
    { id: 2, nombre: 'Chichen Itza', descripcion: 'Maravilla del mundo moderno en Yucatan.' },
    { id: 3, nombre: 'Celestun', descripcion: 'Reserva de la biosfera famosa por sus flamencos.' },
  ]

  // Destinos que pueden aparecer al hacer pull to refresh
  private pool: string[] = ['Izamal', 'Valladolid', 'Progreso', 'Tulum', 'Bacalar', 'Holbox', 'Calakmul', 'Campeche', 'Merida', 'Rio Lagartos']

  obtenerTodos(): Destino[] {
    return this.destinos
  }

  obtenerPorId(id: number): Destino | undefined {
    return this.destinos.find((d) => d.id === id)
  }

  private siguienteId(): number {
    return this.destinos.length ? Math.max(...this.destinos.map((d) => d.id)) + 1 : 1
  }

  agregar(nombre: string): Destino | undefined {
    const limpio = (nombre || '').trim()
    if (!limpio) {
      return undefined
    }
    const nuevo: Destino = { id: this.siguienteId(), nombre: limpio, descripcion: 'Destino agregado por el usuario.' }
    this.destinos.push(nuevo)
    return nuevo
  }

  // Simula un servicio que devuelve un destino nuevo aleatorio
  agregarAleatorio(): Destino | undefined {
    const usados = this.destinos.map((d) => d.nombre)
    const libres = this.pool.filter((n) => usados.indexOf(n) < 0)
    if (!libres.length) {
      return undefined
    }
    const nombre = libres[Math.floor(Math.random() * libres.length)]
    const nuevo: Destino = { id: this.siguienteId(), nombre, descripcion: 'Destino descubierto al actualizar la lista.' }
    this.destinos.push(nuevo)
    return nuevo
  }
}