import { Component, OnInit, inject } from '@angular/core';
import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { SettingsPanelComponent } from './layout/settings-panel/settings-panel.component';
import { AppOAuthService } from './core/services/oauth.service';
import { ConfirmDialogComponent } from './shared/components/confirm/confirm-dialog.component';

@Component({
  selector: 'app-root',
  template: `
    <div class="app-layout">
      <app-sidebar></app-sidebar>
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
      <app-settings-panel class="settings-panel"></app-settings-panel>
    </div>
    <app-confirm-dialog></app-confirm-dialog>
    <p-toast></p-toast>
  `,
  standalone: true,
  imports: [SidebarComponent, SettingsPanelComponent, ConfirmDialogComponent]
})
export class AppComponent implements OnInit {
  private oauth = inject(AppOAuthService);
  ngOnInit() {
    this.oauth.loadDiscoveryAndTryLogin();
  }
}
