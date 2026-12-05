import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule } from '@nativescript/angular'
import { DestinosRoutingModule } from './destinos-routing.module'
import { DestinosComponent } from './destinos.component'
import { DestinoDetalleComponent } from './destino-detalle.component'

@NgModule({
  imports: [NativeScriptCommonModule, DestinosRoutingModule],
  declarations: [DestinosComponent, DestinoDetalleComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class DestinosModule {}