export interface Task {
    id: string;
    nombre: string;
    prioridad: 'baja' | 'media' | 'alta';
    finalizada: boolean;
    fechaCreacion: string;
    fechaActualizacion: string;
    userId: string;
}

export interface TaskListResponse {
    tasks: Task[];
    meta: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}