import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { inject, Injectable } from '@angular/core';
import { TaskListResponse } from '../../interfaces/task.interface';

export interface Task {
    id?: string;
    nombre: string;
    prioridad: 'baja' | 'media' | 'alta';
    finalizada: boolean;
    user_id?: string;
}

@Injectable({ providedIn: 'root' })
export class TaskService {
    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/v1/todo`;

    getTasks(params?: {
        page?: number;
        limit?: number;
        prioridad?: 'baja' | 'media' | 'alta';
        finalizada?: boolean;
    }) {
        return this.http.get<TaskListResponse>(
            `${this.apiUrl}/list`,
            { params: params as any }
        );
    }

    createTask(task: Task): Observable<Task> {
        console.log(task);
        return this.http.post<Task>(`${this.apiUrl}/create`, task);
    }

    updateTask(id: string, task: Partial<Task>): Observable<Task> {
        return this.http.patch<Task>(`${this.apiUrl}/update/${id}`, task);
    }

    deleteTask(id: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/list/${id}`);
    }
}
