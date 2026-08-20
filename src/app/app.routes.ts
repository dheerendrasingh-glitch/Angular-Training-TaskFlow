import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { TaskList } from './components/task-list/task-list';
import { TaskDetail } from './components/task-detail/task-detail';

export const routes: Routes = [
    {
        path: '',
        component: Dashboard
    },
    {
        path: 'tasks',
        component: TaskList
    },
    {
        path: 'tasks/:id',
        component: TaskDetail
    },
    {
        path: '**',
        redirectTo: ''
    }
];
