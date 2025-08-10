import { Component } from '@angular/core';
import { FileUploadComponent } from '../../shared/components/file-upload/file-upload.component';

@Component({
  selector: 'app-dashboard',
  template: `
    <h2>Dashboard</h2>
    <app-file-upload
      uploadUrl="/api/files/upload"
      [auto]="false"
      [multiple]="true"
      (uploadComplete)="onUpload($event)"
    ></app-file-upload>
  `,
  standalone: true,
  imports: [FileUploadComponent]
})
export class DashboardComponent {
  onUpload(e: any){
    console.log('upload complete', e);
  }
}
