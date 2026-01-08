import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, Subject, BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AttendanceService {
  private apiUrl = 'http://localhost:8000';

  // Subjects for in-memory data state
  private typeADataSubject = new BehaviorSubject<any[]>([]);
  private typeBDataSubject = new BehaviorSubject<any[]>([]);
  private hasDataSubject = new BehaviorSubject<boolean>(false);

  // Observables
  typeAData$ = this.typeADataSubject.asObservable();
  typeBData$ = this.typeBDataSubject.asObservable();
  hasData$ = this.hasDataSubject.asObservable();

  constructor(private http: HttpClient) { }

  uploadFile(file: File, type: 'a' | 'b'): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    // Backend now detected type automatically from endpoint
    return this.http.post(`${this.apiUrl}/upload/${type}`, formData);
  }

  setAttendanceData(type: 'typeA' | 'typeB', data: any[]) {
    if (type === 'typeA') {
      this.typeADataSubject.next(data);
    } else {
      this.typeBDataSubject.next(data);
    }
    this.checkDataAvailability();
  }

  setDataAvailable(available: boolean) {
    this.hasDataSubject.next(available);
  }

  private checkDataAvailability() {
    const hasA = this.typeADataSubject.value.length > 0;
    const hasB = this.typeBDataSubject.value.length > 0;
    this.hasDataSubject.next(hasA || hasB);
  }

  getCurrentData() {
    return {
      typeA: this.typeADataSubject.value,
      typeB: this.typeBDataSubject.value
    };
  }
}
