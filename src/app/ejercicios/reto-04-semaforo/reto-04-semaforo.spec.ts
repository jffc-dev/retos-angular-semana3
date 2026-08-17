import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Reto04Semaforo } from './reto-04-semaforo';

describe('Reto04Semaforo', () => {
  let fixture: ComponentFixture<Reto04Semaforo>;
  let component: Reto04Semaforo;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Reto04Semaforo],
    }).compileComponents();

    fixture = TestBed.createComponent(Reto04Semaforo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('resalta la luz roja al iniciar', () => {
    const luces = fixture.nativeElement.querySelectorAll('.signal-light');

    expect(component.estadoActual()).toBe('rojo');
    expect(luces[0].classList).toContain('signal-light--active');
    expect(luces[1].style.opacity).toBe('0.2');
  });

  it('recorre los tres estados y vuelve al primero', () => {
    component.siguienteEstado();
    expect(component.estadoActual()).toBe('amarillo');

    component.siguienteEstado();
    expect(component.estadoActual()).toBe('verde');

    component.siguienteEstado();
    expect(component.estadoActual()).toBe('rojo');
  });
});
