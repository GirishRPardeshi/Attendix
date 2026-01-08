import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AttendanceService } from '../attendance.service';
import { NotificationService } from '../notification.service';

@Component({
    selector: 'app-upload',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './upload.component.html',
    styleUrl: './upload.component.css'
})
export class UploadComponent {
    uploadingA = false;
    uploadingB = false;

    constructor(
        private attendanceService: AttendanceService,
        private notificationService: NotificationService
    ) { }

    onFileSelected(event: any, type: 'a' | 'b') {
        const file: File = event.target.files[0];
        if (file) {
            if (type === 'a') {
                this.uploadingA = true;
            } else {
                this.uploadingB = true;
            }

            this.attendanceService.uploadFile(file, type).subscribe({
                next: (res) => {
                    if (type === 'a') {
                        this.uploadingA = false;
                    } else {
                        this.uploadingB = false;
                    }
                    // Push data to service state
                    this.attendanceService.setAttendanceData(res.type, res.data);
                    this.notificationService.showAlert(res.message, 'success');
                },
                error: (err) => {
                    console.error(err);
                    if (type === 'a') this.uploadingA = false;
                    else this.uploadingB = false;
                    const errorMsg = err.error?.detail || 'Error processing file. Please check format.';
                    this.notificationService.showAlert(errorMsg, 'error');
                }
            });
        }
    }
}
