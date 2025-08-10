# Angular PrimeNG Starter (Confirm + FileUpload)

This minimal starter project demonstrates:
- Reusable ConfirmDialog & ConfirmPopup wrappers (PrimeNG)
- Reusable FileUpload component supporting presigned uploads & chunking
- Zoneless-friendly bootstrap and signal-based services (stubs)

How to use:
1. Install deps: `npm install`
2. Serve: `npm start` (requires `@angular/cli` v20 installed)
3. The app is a small demo — replace backend endpoints in services as needed.

Files of interest:
- src/app/shared/components/confirm/confirm.service.ts
- src/app/shared/components/confirm/confirm-dialog.component.ts
- src/app/shared/components/confirm/confirm-popup.directive.ts
- src/app/shared/components/file-upload/file-upload.component.ts
- src/app/core/services/presign-file.service.ts

Note: This repo is a focused starter. For full production integration, wire OAuth, real API endpoints, and additional configuration.
