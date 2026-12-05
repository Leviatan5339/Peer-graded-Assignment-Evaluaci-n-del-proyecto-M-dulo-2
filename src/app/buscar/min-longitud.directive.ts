import { Directive, Input } from '@angular/core'
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms'

// Validador propio como directiva: [minLongitud]="3" exige al menos 3 caracteres (sin contar espacios de los extremos)
@Directive({
  selector: '[minLongitud]',
  providers: [{ provide: NG_VALIDATORS, useExisting: MinLongitudDirective, multi: true }],
  standalone: false,
})
export class MinLongitudDirective implements Validator {
  @Input('minLongitud') minimo: string | number = 3

  validate(control: AbstractControl): ValidationErrors | null {
    const requerido = Number(this.minimo) || 3
    const actual = ((control.value || '') as string).toString().trim().length
    return actual >= requerido ? null : { minLongitud: { requerido, actual } }
  }
}