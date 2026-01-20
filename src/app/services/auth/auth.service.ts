import { environment } from '../../../environments/environment';  // ← Importa 
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Router } from '@angular/router';


interface LoginResponse {
    access_token: string;
    user: { id: string; email: string; nombre: string };
}

@Injectable({ providedIn: 'root' })
export class AuthService {
    private apiUrl = environment.apiUrl;

    constructor(private http: HttpClient, private router: Router) { }

    register(nombre: string, email: string, password: string): Observable<any> {
        return this.http.post(`${this.apiUrl}/v1/register`, { nombre, email, password });
    }

    login(email: string, password: string): Observable<LoginResponse> {
        return this.http.post<LoginResponse>(`${this.apiUrl}/v1/login`, { email, password })
            .pipe(
                tap(response => {
                    localStorage.setItem('access_token', response.access_token);
                    localStorage.setItem('user', JSON.stringify(response.user));
                })
            );
    }

    isLoggedIn(): boolean {
        return !!localStorage.getItem('access_token');
    }

    getToken(): string | null {
        return localStorage.getItem('access_token');
    }

    logout(): void {
        localStorage.removeItem('access_token');
        localStorage.removeItem('user');
        this.router.navigate(['/login']);
    }

    getUser(): { id: string; email: string; nombre: string } | null {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    }
}