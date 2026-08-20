import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from '../models/task';


@Service()
export class TaskService {
    private http = inject(HttpClient);

    private httpUrl = 'http://localhost:3000/data'

    getTasks() : Observable<Task[]> {
        return this.http.get<Task[]>(this.httpUrl);
    }

    getTask(taskId : number) : Observable<Task> {
        return this.http.get<Task>(`${this.httpUrl}/${taskId}`);
    }
}
