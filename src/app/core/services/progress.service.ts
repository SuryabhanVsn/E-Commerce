import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root',})

    export class ProgressService {
        private key = 'courseProhress';

        private load() {
            return JSON.parse(localStorage.getItem(this.key) || '{}');
        }

        getProgressMap(): Record<number, 'completed' | 'in-progress'> {     
            return this.load();
        }

        getStatus(courseId: number) {
            return this.load()[courseId];
        }

        setStatus(courseId: number, status: 'completed' | 'in-progress') {
            const map = this.load();
            map[courseId] = status;
            localStorage.setItem(this.key, JSON.stringify(map));
        }

        clear(){
            localStorage.removeItem(this.key);
        }
    }