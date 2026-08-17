import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('crea la aplicación', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('muestra los retos 4 y 6 dentro del recorrido', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const elemento: HTMLElement = fixture.nativeElement;
    const titulos = Array.from(elemento.querySelectorAll<HTMLHeadingElement>('h2')).map((titulo) =>
      titulo.textContent?.trim(),
    );

    expect(titulos).toEqual(['Semáforo interactivo', 'Campo con autofocus']);
  });
});
