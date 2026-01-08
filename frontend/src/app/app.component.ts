import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UploadComponent } from './components/upload.component';
import { DashboardComponent } from './components/dashboard.component';
import { CommonModule } from '@angular/common';
import { NotificationService, Alert } from './notification.service';
import { AttendanceService } from './attendance.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, UploadComponent, DashboardComponent, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'Employee Attendance Analytics';
  alerts: Alert[] = [];
  hasDashboardData = false;

  private notificationService: NotificationService;
  private attendanceService: AttendanceService;

  constructor(
    notificationService: NotificationService,
    attendanceService: AttendanceService
  ) {
    this.notificationService = notificationService;
    this.attendanceService = attendanceService;
  }

  ngOnInit() {
    this.notificationService.alerts$.subscribe((alerts: Alert[]) => {
      this.alerts = alerts;
    });

    // Subscribe to data availability
    this.attendanceService.hasData$.subscribe((available: boolean) => {
      this.hasDashboardData = available;
    });
  }

  removeAlert(id: number) {
    this.notificationService.removeAlert(id);
  }
}
