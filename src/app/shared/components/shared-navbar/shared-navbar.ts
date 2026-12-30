import { Component, ElementRef, viewChild } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { SharedDownloadCv } from '../shared-download-cv/shared-download-cv';

@Component({
  selector: 'shared-navbar',
  imports: [TranslatePipe, RouterLink, RouterLinkActive, SharedDownloadCv],
  templateUrl: './shared-navbar.html',
  styleUrl: './shared-navbar.scss',
  host: {
    '(document:click)': 'onDocumentClick($event)',
  },
})
export class SharedNavbar {
  navLinks = [
    { label: 'NAV.HOME', path: '/' },
    { label: 'NAV.ABOUT', path: '/about-me' },
    { label: 'NAV.SKILLS', path: '/skills' },
    { label: 'NAV.PROJECTS', path: '/projects' },
  ];
 
  menuOpen = false;
  toggleMenu() { this.menuOpen = !this.menuOpen; }

  userMenuOpen = false;
  toggleUserMenu() { this.userMenuOpen = !this.userMenuOpen; }

  private userMenu = viewChild<ElementRef<HTMLElement>>('userMenu');
  private mobileMenu = viewChild<ElementRef<HTMLElement>>('mobileMenu');
  private hamburger = viewChild<ElementRef<HTMLElement>>('hamburger');

  onDocumentClick(event: MouseEvent) {
    const target = event.target as Node;

    if (this.userMenuOpen && !this.userMenu()?.nativeElement.contains(target)) {
      this.userMenuOpen = false;
    }

    if (
      this.menuOpen &&
      !this.mobileMenu()?.nativeElement.contains(target) &&
      !this.hamburger()?.nativeElement.contains(target)
    ) {
      this.menuOpen = false;
    }
  }
}
