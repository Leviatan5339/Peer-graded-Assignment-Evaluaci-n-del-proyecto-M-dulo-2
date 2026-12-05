import { Component, OnInit } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RouterExtensions } from '@nativescript/angular'
import { Destino, DestinosService } from './destinos.service'

@Component({
  selector: 'DestinoDetalle',
  templateUrl: './destino-detalle.component.html',
  standalone: false,
})
export class DestinoDetalleComponent implements OnInit {
  destino?: Destino

  constructor(
    private ruta: ActivatedRoute,
    private servicio: DestinosService,
    private router: RouterExtensions
  ) {}

  ngOnInit(): void {
    const id = Number(this.ruta.snapshot.paramMap.get('id'))
    this.destino = this.servicio.obtenerPorId(id)
  }

  volver(): void {
    this.router.back()
  }
}