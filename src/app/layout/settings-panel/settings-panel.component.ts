import { Component } from '@angular/core';

@Component({
  selector: 'app-settings-panel',
  template: `<div class="settings-panel" style="position:fixed; right:0; top:4rem; background:#fff; padding:1rem; border-left:1px solid #eee;">
    <h4>Settings</h4>
    <p>Theme controls go here.</p>
  </div>`,
  standalone: true
})
export class SettingsPanelComponent {}
