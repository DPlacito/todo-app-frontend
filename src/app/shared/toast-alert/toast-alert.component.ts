import { Component, input, Input, signal } from '@angular/core';
import { ButtonCloseDirective, ProgressBarDirective, ProgressComponent, ToastBodyComponent, ToastComponent, ToasterComponent, ToastHeaderComponent } from '@coreui/angular';

@Component({
  selector: 'app-toast-alert',
  imports: [
    ProgressComponent,
    ToasterComponent,
    ToastComponent,
    ToastHeaderComponent,
    ToastBodyComponent,
    ProgressComponent,
    ProgressBarDirective,
    ButtonCloseDirective],
  templateUrl: './toast-alert.component.html',
  styleUrl: './toast-alert.component.scss',
})
export class ToastAlertComponent {

  @Input() header = 'Aviso';
  @Input() body = '';
  @Input() color: 'success' | 'danger' | 'warning' | 'light' | 'info' = 'info';
  @Input() progressColor: 'success' | 'danger' | 'warning' | 'info' | 'light' = 'info';
  @Input() position: string = 'bottom-end';
  @Input() variant: 'basic' | 'simple' = 'basic';

  visible = signal(false);
  percentage = signal(0);

  show() {
    this.visible.set(true);
  }

  hide() {
    this.visible.set(false);
  }

  toggle() {
    this.visible.update(v => !v);
  }

  onVisibleChange(value: boolean) {
    this.visible.set(value);
    if (!value) this.percentage.set(0);
  }

  onTimerChange(value: number) {
    this.percentage.set(value * 25);
  }

  showToast(options: {
    body: string;
    header?: string;
    color?: 'success' | 'danger' | 'warning' | 'info' | 'light';
    progressColor?: 'success' | 'danger' | 'warning' | 'info';
    variant?: 'basic' | 'simple';
    position?: string;
  }) {
    this.body = options.body;
    this.header = options.header ?? 'Aviso';
    this.color = options.color ?? 'info';
    this.progressColor = options.progressColor ?? options.color ?? 'info';
    this.variant = options.variant ?? 'basic';
    this.position = options.position ?? 'bottom-end';

    this.percentage.set(0);
    this.visible.set(true);
  }
}