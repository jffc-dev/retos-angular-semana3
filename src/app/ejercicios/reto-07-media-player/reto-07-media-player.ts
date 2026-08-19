import { NgStyle, NgClass } from '@angular/common';
import { Component, computed, ElementRef, signal, viewChild } from '@angular/core';

@Component({
  selector: 'app-reto-07-media-player',
  standalone: true,
  imports: [NgStyle,NgClass],
  templateUrl: './reto-07-media-player.html',
})
export class Reto07MediaPlayer {
  readonly videoRef = viewChild.required<ElementRef<HTMLVideoElement>>('videoRef');

  readonly reproduciendo = signal(false);
  readonly tiempoActual = signal(0);
  readonly duracion = signal(0);

  readonly progreso = computed<number>(() => {
    if (this.duracion() === 0) return 0;
    return (this.tiempoActual() / this.duracion()) * 100;
  });

  reproducir(): void {
    this.videoRef().nativeElement.play();
  }

  pausar(): void {
    this.videoRef().nativeElement.pause();
  }

  reiniciar(): void {
    const video = this.videoRef().nativeElement;
    video.currentTime = 0;
    video.play();
  }

  onLoadedMetadata(event: Event): void {
    const video = event.target as HTMLVideoElement;
    this.duracion.set(video.duration);
  }

  onTimeUpdate(event: Event): void {
    const video = event.target as HTMLVideoElement;
    this.tiempoActual.set(video.currentTime);
  }
}
