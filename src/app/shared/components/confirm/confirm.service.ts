import { Injectable, inject } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';

@Injectable({ providedIn: 'root' })
export class ConfirmService {
  private confirm = inject(ConfirmationService);
  private toast = inject(MessageService);

  confirm(opts: { message?: string; header?: string; accept?: () => void; reject?: () => void; key?: string }) {
    this.confirm.confirm({
      key: opts.key,
      message: opts.message || 'Are you sure?',
      header: opts.header || 'Confirm',
      accept: opts.accept,
      reject: opts.reject
    });
  }

  popup(anchor: any, opts: { message?: string; accept?: () => void; reject?: () => void; key?: string }) {
    this.confirm.confirm({
      key: opts.key || 'popup',
      target: anchor,
      message: opts.message || 'Are you sure?',
      accept: opts.accept,
      reject: opts.reject
    });
  }

  toastMsg(summary: string, detail?: string, severity: 'success'|'info'|'warn'|'error' = 'info') {
    this.toast.add({severity, summary, detail});
  }
}
