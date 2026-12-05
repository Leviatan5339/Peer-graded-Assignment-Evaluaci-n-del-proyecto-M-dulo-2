import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule, NativeScriptFormsModule, registerElement } from '@nativescript/angular'
import { PullToRefresh } from '@nativescript-community/ui-pulltorefresh'
import { BuscarRoutingModule } from './buscar-routing.module'
import { BuscarComponent } from './buscar.component'
import { MinLongitudDirective } from './min-longitud.directive'

// Registra el elemento <PullToRefresh> del plugin para usarlo en las plantillas
registerElement('PullToRefresh', () => PullToRefresh)

@NgModule({
  imports: [NativeScriptCommonModule, NativeScriptFormsModule, BuscarRoutingModule],
  declarations: [BuscarComponent, MinLongitudDirective],
  schemas: [NO_ERRORS_SCHEMA],
})
export class BuscarModule {}