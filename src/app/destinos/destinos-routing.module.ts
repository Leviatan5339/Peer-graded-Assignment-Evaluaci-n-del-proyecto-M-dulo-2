import { NgModule } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptRouterModule } from '@nativescript/angular'
import { DestinosComponent } from './destinos.component'
import { DestinoDetalleComponent } from './destino-detalle.component'

const routes: Routes = [
  { path: '', component: DestinosComponent },
  { path: 'detalle/:id', component: DestinoDetalleComponent },
]

@NgModule({
  imports: [NativeScriptRouterModule.forChild(routes)],
  exports: [NativeScriptRouterModule],
})
export class DestinosRoutingModule {}