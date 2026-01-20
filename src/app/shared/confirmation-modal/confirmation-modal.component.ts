import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { ButtonDirective, ModalBodyComponent, ModalComponent, ModalFooterComponent, ModalHeaderComponent, ModalTitleDirective } from '@coreui/angular';

@Component({
  selector: 'app-confirmation-modal',
  imports: [
    ModalComponent,
    ModalHeaderComponent,
    ModalBodyComponent,
    ModalFooterComponent,
    ModalTitleDirective,
    ButtonDirective
  ],
  templateUrl: './confirmation-modal.component.html',
  styleUrl: './confirmation-modal.component.scss',
})
export class ConfirmationModalComponent {

  @Input() title = 'Modal';
  @Input() confirmText = 'Confirmar';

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