import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { SharedSocialNetworks } from '../shared-social-networks/shared-social-networks';

@Component({
  selector: 'shared-footer',
  imports: [NgOptimizedImage, RouterLink, TranslatePipe, SharedSocialNetworks],
  templateUrl: './shared-footer.html',
  styleUrl: './shared-footer.scss',
})
export class SharedFooter {
  readonly navLinks = [
    { label: 'NAV.HOME', path: '/' },
    { label: 'NAV.ABOUT', path: '/about-me' },
    { label: 'FOOTER.SKILLS', path: '/skills' },
    { label: 'FOOTER.PROJECTS', path: '/projects' },
  ];
}
