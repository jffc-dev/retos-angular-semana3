import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Reto06Autofocus } from './reto-06-autofocus';

describe('Reto06Autofocus', () => {
  let fixture: ComponentFixture<Reto06Autofocus>;
  let component: Reto06Autofocus;
  let input: HTMLInputElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Reto06Autofocus],
    }).compileComponents();

    fixture = TestBed.createComponent(Reto06Autofocus);
    component = fixture.componentInstance;
    fixture.detectChanges();
    input = fixture.nativeElement.querySelector('input');
  });

  it('enfoca el campo cuando se monta', () => {
    expect(document.activeElement).toBe(input);
  });

  it('muestra el error mientras el nombre es muy corto', () => {
    input.value = 'Al';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(component.mostrarError()).toBe(true);
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.classList).toContain('field-input--error');
  });

  it('selecciona el texto y recupera el foco al limpiar', () => {
    component.nombre.set('Fabrizio');
    fixture.detectChanges();

    component.seleccionarTodo();
    expect(input.selectionStart).toBe(0);
    expect(input.selectionEnd).toBe(8);

    component.limpiar();
    expect(component.nombre()).toBe('');
    expect(document.activeElement).toBe(input);
  });
});
