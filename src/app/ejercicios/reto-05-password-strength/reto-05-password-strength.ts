import { NgStyle, NgClass } from '@angular/common';
import { Component, computed, signal, ViewEncapsulation } from '@angular/core';

type NivelFuerza = 'vacio' | 'debil' | 'media' | 'fuerte';

@Component({
  selector: 'app-reto-05-password-strength',
  standalone: true,
  imports: [NgStyle, NgClass],
  templateUrl: './reto-05-password-strength.html',
  styleUrl: './reto-05-password-strength.css'
})
export class Reto05PasswordStrength {
  readonly password = signal('');

  readonly puntaje = computed<number>(() => {
    const valor = this.password();
    if (!valor) return 0;

    const criterios = [
      valor.length >= 8,
      /[a-z]/.test(valor) && /[A-Z]/.test(valor),
      /[0-9]/.test(valor),
      /[^A-Za-z0-9]/.test(valor),
    ];

    return criterios.filter(Boolean).length;
  });

  readonly nivel = computed<NivelFuerza>(() => {
    if (!this.password()) return 'vacio';
    if (this.puntaje() <= 1) return 'debil';
    if (this.puntaje() <= 2) return 'media';
    return 'fuerte';
  });

  readonly porcentaje = computed<number>(() => {
    const valores: Record<NivelFuerza, number> = {
      vacio: 0,
      debil: 33,
      media: 66,
      fuerte: 100,
    };
    return valores[this.nivel()];
  });

  readonly color = computed<string>(() => {
    const colores: Record<NivelFuerza, string> = {
      vacio: '#9ca3af',
      debil: '#dc2626',
      media: '#d97706',
      fuerte: '#059669',
    };
    return colores[this.nivel()];
  });

  readonly estilosBarra = computed<object>(() => ({
    width: `${this.porcentaje()}%`,
    'background-color': this.color(),
  }));

  readonly clasesTexto = computed<object>(() => ({
    'text-gray-400': this.nivel() === 'vacio',
    'text-red-600': this.nivel() === 'debil',
    'text-amber-600': this.nivel() === 'media',
    'text-emerald-600': this.nivel() === 'fuerte',
  }));

  actualizarPassword(event: Event): void {
    const valor = (event.target as HTMLInputElement).value;
    this.password.set(valor);
  }
}
