import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class PresignFileService {
  private http = inject(HttpClient);

  async getSignedUrl(fileName: string, contentType: string) {
    return this.http.post<any>('/api/files/presign', { fileName, contentType }).toPromise();
  }

  async initChunkUpload(fileName: string, totalChunks: number) {
    return this.http.post<any>('/api/files/init-chunk', { fileName, totalChunks }).toPromise();
  }
}
