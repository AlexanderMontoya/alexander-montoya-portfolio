import { Component, computed } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProjectsData } from '@core/data/projects.data';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'home-featured-projects',
  imports: [NgOptimizedImage, RouterLink, TranslatePipe],
  templateUrl: './featured-projects.html',
  styleUrl: './featured-projects.scss',
})
export class FeaturedProjects {
  public listProjects = computed(()=>ProjectsData.filter(p=>p.featuredProject));
}
