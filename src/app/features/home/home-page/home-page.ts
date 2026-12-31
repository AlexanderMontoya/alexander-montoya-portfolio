import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { SharedDownloadCv } from '@shared/components/shared-download-cv/shared-download-cv';
import { SharedSocialNetworks } from '@shared/components/shared-social-networks/shared-social-networks';
import { MontisTemplate } from '@montis/montis-template';
import { KeyTechnologies } from '../components/key-technologies/key-technologies';
import { FeaturedProjects } from '../components/featured-projects/featured-projects';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, TranslatePipe, SharedDownloadCv, SharedSocialNetworks, MontisTemplate, KeyTechnologies, FeaturedProjects],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePage {
  readonly stats = [
    { value: '+3', label: 'HOME.STATS.EXPERIENCE', detail: 'HOME.STATS.EXPERIENCE_DETAIL' },
    { value: '15+', label: 'HOME.STATS.PROJECTS', detail: 'HOME.STATS.PROJECTS_DETAIL' },
  ];
}
