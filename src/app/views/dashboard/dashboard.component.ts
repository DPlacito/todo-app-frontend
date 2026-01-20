import { Component, inject, OnInit, signal, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  AlignDirective,
  BadgeComponent,
  ButtonDirective,
  ButtonGroupComponent,
  CardBodyComponent,
  CardComponent,
  ColComponent,
  FormControlDirective,
  FormDirective,
  FormLabelDirective,
  FormSelectDirective,
  PageItemDirective,
  PageLinkDirective,
  PaginationComponent,
  RowComponent,
  SpinnerComponent,
  TableColorDirective,
  TableDirective
} from '@coreui/angular';
import { IconDirective } from '@coreui/icons-angular';

import { Task, TaskService } from '../../services/task/task.service';
import { TitleCasePipe } from '@angular/common';
import { ToastAlertComponent } from '../../shared/toast-alert/toast-alert.component';
import { TaskModalComponent } from '../../shared/task-modal/task-modal.component';
import { ConfirmationModalComponent } from '../../shared/confirmation-modal/confirmation-modal.component';
import { RouterLink } from '@angular/router';

@Component({
  templateUrl: 'dashboard.component.html',
  styleUrls: ['dashboard.component.scss'],
  imports: [
    SpinnerComponent,
    CardComponent,
    CardBodyComponent,
    RowComponent,
    ColComponent,
    TableColorDirective,
    TableDirective,
    AlignDirective,
    ButtonDirective,
    ButtonGroupComponent,
    IconDirective,
    ReactiveFormsModule,
    TableDirective,
    BadgeComponent,
    TitleCasePipe,
    ToastAlertComponent,
    ReactiveFormsModule,
    FormSelectDirective,
    TaskModalComponent,
    ConfirmationModalComponent,
    FormsModule,
    FormDirective,
    FormLabelDirective,
    FormControlDirective,
    PaginationComponent,
    PageItemDirective,
    PageLinkDirective]
})
export class DashboardComponent implements OnInit {

  private taskService = inject(TaskService);
  private fb = inject(FormBuilder);

  @ViewChild('toast') toast!: ToastAlertComponent;
  @ViewChild('taskModal') taskModal!: TaskModalComponent;
  @ViewChild('confirmationModal') confirmationModal!: ConfirmationModalComponent;

  tasks = signal<Task[]>([]);
  spinner = signal(false);
  loaded = signal(false);

  // filtros

  prioridad = signal<'baja' | 'media' | 'alta' | null>(null);
  finalizada = signal<boolean | null>(null);
  priorityFilter = signal<'baja' | 'media' | 'alta' | null>(null);
  statusFilter = signal<boolean | null>(null);
  page = signal(1);
  limit = signal(10);


  totalPages = signal(1);

  editMode = false;
  selectedTaskId?: string;

  taskForm = this.fb.group({
    nombre: ['', [Validators.required]],
    prioridad: ['baja' as 'baja' | 'media' | 'alta', [Validators.required]],
    finalizada: [false]
  });

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.spinner.set(true);

    const params: any = {
      page: this.page(),
      limit: this.limit(),
    };

    if (this.priorityFilter() !== null) {
      params.prioridad = this.priorityFilter();
    }

    if (this.statusFilter() !== null) {
      params.finalizada = this.statusFilter();
    }

    this.taskService.getTasks(params).subscribe({
      next: (response) => {
        this.tasks.set(response.tasks);
        this.totalPages.set(response.meta.totalPages);
        this.spinner.set(false);
        this.loaded.set(true);
      },
      error: () => {
        this.tasks.set([]);
        this.spinner.set(false);
        this.loaded.set(true);
      }
    });
  }

  getPriorityColor(prioridad: string): string {
    const colors: any = { baja: 'success', media: 'warning', alta: 'danger' };
    return colors[prioridad] || 'secondary';
  }

  saveTask() {
    if (this.taskForm.valid) {
      const taskData = this.taskForm.value as Task;

      if (this.editMode && this.selectedTaskId) {
        this.taskService.updateTask(this.selectedTaskId, taskData).subscribe({
          next: () => {
            this.toast.showToast({
              header: 'Éxito',
              body: 'Tarea actualizada con éxito',
              color: 'success',
            });
            this.loadTasks();
            this.taskModal.close();
          },
          error: (err) => {
            this.toast.showToast({
              header: 'Error',
              body: 'Error al actualizar tarea. Intenta más tarde.',
              color: 'danger',
            });
          }
        });
      } else {
        this.taskService.createTask(taskData).subscribe({
          next: () => {
            this.toast.showToast({
              header: 'Éxito',
              body: 'Tarea registrada con éxito',
              color: 'success',
            });
            this.loadTasks();
            this.taskModal.close();
          }
        });
      }
    }
  }

  editTask(task: Task) {
    this.editMode = true;
    this.selectedTaskId = task.id;

    this.taskForm.patchValue({
      nombre: task.nombre,
      prioridad: task.prioridad,
      finalizada: task.finalizada
    });

    this.taskModal.open();
  }

  toggleTaskStatus(task: Task) {
    this.taskService.updateTask(task.id!, { finalizada: !task.finalizada }).subscribe(() => {
      this.loadTasks();
      this.toast.showToast({
        header: 'Éxito',
        body: 'Tarea completada con éxito',
        color: 'success',
      });
    });
  }

  deleteTask(id: string) {
    this.selectedTaskId = id;
    this.confirmationModal.open();
  }

  confirmDeleteTask() {
    if (!this.selectedTaskId) return;

    this.taskService.deleteTask(this.selectedTaskId).subscribe({
      next: () => {
        this.loadTasks();
        this.confirmationModal.close();

        this.toast.showToast({
          header: 'Éxito',
          body: 'Tarea eliminada correctamente',
          color: 'success',
        });
      },
      error: () => {
        this.toast.showToast({
          header: 'Error',
          body: 'No se pudo eliminar la tarea',
          color: 'danger',
        });
      }
    });
  }

  openModal() {
    this.editMode = false;
    this.taskForm.reset({ prioridad: 'baja', finalizada: false });
    this.taskModal.open();
  }

  onPriorityChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;

    if (value === 'baja' || value === 'media' || value === 'alta') {
      this.priorityFilter.set(value);
    } else {
      this.priorityFilter.set(null);
    }

    this.page.set(1);
    this.loadTasks();
  }

  onStatusChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;

    this.statusFilter.set(
      value === ''
        ? null
        : value === 'true'
    );

    this.page.set(1);
    this.loadTasks();
  }

  goToPage(page: number) {
    if (page < 1 || page > this.totalPages()) return;

    this.page.set(page);
    this.loadTasks();
  }
}