import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { ThemeService } from '../../core/services/theme.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  template: `
    <aside class="sidebar" [class.collapsed]="theme.settings().sidebarCollapsed" [style.width]="theme.settings().sidebarCollapsed ? 'var(--sidebar-collapsed-width)' : theme.settings().sidebarWidth">
      <div class="sidebar-top">
        <button pButton pRipple icon="pi pi-bars" class="collapse-btn" (click)="toggle()"></button>
        <div class="brand" *ngIf="!theme.settings().sidebarCollapsed">My App</div>
      </div>

      <nav class="nav">
        <a routerLink="/dashboard" pTooltip="Home" tooltipPosition="right" class="nav-item">
          <i class="pi pi-home"></i>
          <span class="label" *ngIf="!theme.settings().sidebarCollapsed">Home</span>
        </a>
        <a routerLink="/subscriptions" pTooltip="Subscriptions" tooltipPosition="right" class="nav-item">
          <i class="pi pi-users"></i>
          <span class="label" *ngIf="!theme.settings().sidebarCollapsed">Subscriptions</span>
        </a>
        <a routerLink="/library" pTooltip="Library" tooltipPosition="right" class="nav-item">
          <i class="pi pi-folder"></i>
          <span class="label" *ngIf="!theme.settings().sidebarCollapsed">Library</span>
        </a>
      </nav>

      <div class="sidebar-footer">
        <button pButton label="Settings" icon="pi pi-cog" (click)="openSettings()" *ngIf="!theme.settings().sidebarCollapsed"></button>
      </div>
    </aside>
  `,
  styles: [`
    .sidebar { height:100vh; background:var(--app-surface); border-right:1px solid rgba(0,0,0,0.06); transition: width .18s; display:flex; flex-direction:column; }
    .sidebar .sidebar-top { padding:0.75rem; display:flex; align-items:center; gap:0.5rem; }
    .collapse-btn { margin-right: .5rem; }
    .nav { padding: .5rem; display:flex; flex-direction:column; gap:.25rem; }
    .nav-item { display:flex; align-items:center; gap:0.75rem; padding:.6rem; border-radius:6px; color:inherit; text-decoration:none; }
    .nav-item:hover { background: rgba(0,0,0,0.03); }
    .label { white-space:nowrap; }
    .sidebar.collapsed .label { display:none; }
    .sidebar-footer { margin-top:auto; padding:.75rem; }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [RouterModule]
})
export class SidebarComponent {
  private theme = inject(ThemeService);

  toggle() {
    this.theme.set({ sidebarCollapsed: !this.theme.settings().sidebarCollapsed });
  }
  openSettings(){
    document.querySelector('.settings-panel')?.classList.toggle('open');
  }
}
