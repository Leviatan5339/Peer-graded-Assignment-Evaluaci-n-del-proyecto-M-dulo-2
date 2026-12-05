import { Component } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { Application, Dialogs, EventData, GestureEventData, ItemEventData, View } from '@nativescript/core'
import { Destino, DestinosService } from '../destinos/destinos.service'
import { ToastService } from './toast.service'

@Component({
  selector: 'Buscar',
  templateUrl: './buscar.component.html',
  standalone: false,
})
export class BuscarComponent {
  filtro = ''
  nuevo = ''
  resultados: Destino[] = []
  private categorias = ['Cultura', 'Naturaleza', 'Playa', 'Gastronomia']

  constructor(private servicio: DestinosService, private router: RouterExtensions, private toast: ToastService) {
    this.filtrar()
  }

  filtrar(): void {
    const f = (this.filtro || '').toLowerCase().trim()
    this.resultados = this.servicio.obtenerTodos().filter((d) => d.nombre.toLowerCase().indexOf(f) >= 0)
  }

  agregar(): void {
    if ((this.nuevo || '').trim().length < 3) {
      return
    }
    const d = this.servicio.agregar(this.nuevo)
    this.nuevo = ''
    this.filtrar()
    if (d) {
      this.toast.mostrar('Destino agregado: ' + d.nombre)
    }
  }

  // Navegacion de la lista al detalle con RouterExtensions.navigate
  onItemTap(args: ItemEventData): void {
    const destino = this.resultados[args.index]
    if (destino) {
      this.router.navigate(['/destinos/detalle', destino.id], { transition: { name: 'slide', duration: 250 } })
    }
  }

  // Pull to refresh (plugin @nativescript-community/ui-pulltorefresh)
  onRefresh(args: EventData): void {
    const pull: any = args.object
    setTimeout(() => {
      const nuevo = this.servicio.agregarAleatorio()
      this.filtrar()
      pull.refreshing = false
      this.toast.mostrar(nuevo ? 'Nuevo destino: ' + nuevo.nombre : 'No hay destinos nuevos por ahora')
    }, 1200)
  }

  // Dialogo de tipo action: modifica el atributo "categoria" del objeto
  async elegirCategoria(item: Destino): Promise<void> {
    const r = await Dialogs.action({
      title: 'Categoria',
      message: 'Elige una categoria para ' + item.nombre,
      cancelButtonText: 'Cancelar',
      actions: this.categorias,
    })
    if (r && r !== 'Cancelar') {
      item.categoria = r
      this.resultados = [...this.resultados]
      this.toast.mostrar(item.nombre + ' ahora es: ' + r)
    }
  }

  estrella(item: Destino): string {
    return item.favorito ? '★' : '☆'
  }

  // Gesto long press + animacion de rotacion
  alternarFavorito(args: GestureEventData, item: Destino): void {
    item.favorito = !item.favorito
    const vista = args.object as View
    ;(vista as any).text = this.estrella(item)
    vista
      .animate({ rotate: 360, duration: 500 })
      .then(() => {
        vista.rotate = 0
      })
      .catch(() => {})
    this.toast.mostrar(item.favorito ? item.nombre + ' agregado a favoritos' : item.nombre + ' quitado de favoritos')
  }

  onDrawerButtonTap(): void {
    const sideDrawer: any = Application.getRootView()
    if (sideDrawer && sideDrawer.showDrawer) {
      sideDrawer.showDrawer()
    }
  }
}