import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'shared-download-cv',
  imports: [TranslatePipe],
  template: `
    <button class="btn btn_cv center">
        <span class="icon icon-download"></span>
        {{ 'DOWNLOAD_CV' | translate }}
    </button>
  `,
  styleUrl: './shared-download-cv.scss',
})
export class SharedDownloadCv {}
