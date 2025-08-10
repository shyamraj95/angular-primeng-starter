import { provide } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';

export const sharedProviders = [
  { provide: ConfirmationService, useClass: ConfirmationService },
  { provide: MessageService, useClass: MessageService }
];
