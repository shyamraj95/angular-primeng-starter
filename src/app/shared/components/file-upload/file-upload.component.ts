import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { PresignFileService } from '../../../core/services/presign-file.service';

@Component({
  selector: 'app-file-upload',
  template: `
    <p-fileUpload name="file"
      [customUpload]="true"
      [auto]="auto"
      [multiple]="multiple"
      (uploadHandler)="handleUpload($event)"></p-fileUpload>
  `,
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FileUploadComponent {
  @Input() uploadUrl = '/api/files/upload';
  @Input() auto = false;
  @Input() multiple = false;
  @Input() chunkSize = 5 * 1024 * 1024; // 5MB
  @Output() uploadComplete = new EventEmitter<any>();
  @Output() progress = new EventEmitter<{ file: File, loaded: number, total: number }>();

  constructor(private presign: PresignFileService) {}

  async handleUpload(event: any) {
    const files: File[] = event.files;
    try {
      for (const f of files) {
        if (f.size <= this.chunkSize) {
          const presigned = await this.presign.getSignedUrl(f.name, f.type);
          if (presigned.url) {
            await this.uploadWithXhr(presigned.url, f, presigned.headers || {});
          } else if (presigned.form) {
            const fd = new FormData();
            Object.entries(presigned.form).forEach(([k, v]: any) => fd.append(k, v));
            fd.append('file', f);
            await this.uploadWithXhr(presigned.action || this.uploadUrl, fd, presigned.headers || {});
          } else {
            const fd = new FormData(); fd.append('file', f);
            await this.uploadWithXhr(this.uploadUrl, fd, {});
          }
        } else {
          const init = await this.presign.initChunkUpload(f.name, Math.ceil(f.size / this.chunkSize));
          const chunkUrls: string[] = init.chunkUrls || [];
          for (let i = 0; i < chunkUrls.length; i++) {
            const start = i * this.chunkSize;
            const end = Math.min(start + this.chunkSize, f.size);
            const blob = f.slice(start, end);
            await this.uploadWithXhr(chunkUrls[i], blob, {});
            this.progress.emit({ file: f, loaded: end, total: f.size });
          }
          if (init.finalizeUrl) await fetch(init.finalizeUrl, { method: 'POST', body: JSON.stringify({ fileName: f.name }), headers: { 'Content-Type': 'application/json' } });
        }
      }
      event.options.clear();
      this.uploadComplete.emit({ success: true });
    } catch (err) {
      console.error('Upload failed', err);
      this.uploadComplete.emit({ success: false, error: err });
    }
  }

  private uploadWithXhr(url: string, data: BodyInit, headers: Record<string, string>) {
    return new Promise<void>((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      const method = data instanceof FormData ? 'POST' : 'PUT';
      xhr.open(method, url, true);
      Object.entries(headers).forEach(([k, v]) => xhr.setRequestHeader(k, v));
      xhr.upload.onprogress = (ev) => {
        if (ev.lengthComputable) this.progress.emit({ file: (data as any).get ? (data as FormData).get('file') : null, loaded: ev.loaded, total: ev.total });
      };
      xhr.onload = () => xhr.status >= 200 && xhr.status < 300 ? resolve() : reject(new Error('Upload failed status ' + xhr.status));
      xhr.onerror = () => reject(new Error('XHR error'));
      xhr.send(data as any);
    });
  }
}
