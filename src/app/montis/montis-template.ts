import { Component, inject, input } from '@angular/core';
import { MontisService } from '@montis/service/montis.service';
import { ClothingCasual } from './components/clothing-casual/clothing-casual';
import { ClothingTechwear } from './components/clothing-techwear/clothing-techwear';

@Component({
  selector: 'montis-template',
  imports: [ClothingCasual, ClothingTechwear],
  templateUrl: './montis-template.html',
  styleUrl: './montis-template.scss',
  host: {
    '[style.width]': 'size()',
    '[style.--shirt-top]': 'configuration().shirt_top_color',
    '[style.--pants]': 'configuration().pants_color',
    '[style.--sneakers]': 'configuration().sneakwers_color',
  },
})
export class MontisTemplate {
  private montisService = inject(MontisService);

  size = input('500px');

  configuration = this.montisService.configuration;
}
