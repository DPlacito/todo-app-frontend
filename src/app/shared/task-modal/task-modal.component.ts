import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { ButtonDirective, ModalBodyComponent, ModalComponent, ModalFooterComponent, ModalHeaderComponent, ModalTitleDirective } from '@coreui/angular';

@Component({
  selector: 'app-task-modal',
  imports: [
    ModalComponent,
    ModalHeaderComponent,
    ModalBodyComponent,
    ModalFooterComponent,
    ModalTitleDirective,
    ButtonDirective
  ],
  templateUrl: './task-modal.component.html',
  styleUrl: './task-modal.component.scss',
})
export class TaskModalComponent {
  @Input() title = 'Modal';
  @Input() confirmText = 'Guardar';
  @Input() disableSave = false;

  @Output() onConfirm = new EventEmitter<void>();
  @Output() onClose = new EventEmitter<void>();

  visible = signal(false);

  open() {
    this.visible.set(true);
  }

  close() {
    this.visible.set(false);
    this.onClose.emit();
  }

  confirm() {
    this.onConfirm.emit();
  }

  onVisibleChange(value: boolean) {
    this.visible.set(value);
    if (!value) this.onClose.emit();
  }
}
