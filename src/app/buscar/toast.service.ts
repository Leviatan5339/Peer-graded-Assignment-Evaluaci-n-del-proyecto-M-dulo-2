import { Injectable } from '@angular/core'
import { Dialogs, isAndroid, Utils } from '@nativescript/core'

// Toast nativo de Android (android.widget.Toast). En iOS no existe, se usa un aviso simple.
@Injectable({ providedIn: 'root' })
export class ToastService {
  mostrar(mensaje: string, largo = false): void {
    if (isAndroid) {
      const droid = (globalThis as any).android
      const contexto = (Utils as any).android.getApplicationContext()
      droid.widget.Toast.makeText(contexto, mensaje, largo ? 1 : 0).show()
    } else {
      Dialogs.alert({ title: 'Aviso', message: mensaje, okButtonText: 'OK' })
    }
  }
}