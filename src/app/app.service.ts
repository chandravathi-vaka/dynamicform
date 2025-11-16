import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IFormData } from './models/form-data.model';
@Injectable({
    providedIn: 'root'
})
export class AppService {
    private httpClient = inject(HttpClient);

    fetchData(path: string) {
        return this.httpClient.get<IFormData>(path);
    }
}