import { Component, computed } from '@angular/core';
import { TechnologiesData } from '@core/data/technologies.data';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'home-key-technologies',
  imports: [TranslatePipe],
  templateUrl: './key-technologies.html',
  styleUrl: './key-technologies.scss',
})
export class KeyTechnologies {
  public listKeyTechnologies = computed(()=>TechnologiesData.filter(t=>t.mainTechnology));
}
