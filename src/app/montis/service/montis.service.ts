import { inject, Service, signal } from '@angular/core';
import { StorageService } from '@core/services/storage.service';
import { MontisModel } from '@montis/model/montis.model';

const loadMontisConfiguration = (storageService: StorageService): MontisModel | undefined => {
  const montisConfiguration = storageService.getItem<MontisModel>('montisConfiguration');
  return montisConfiguration ? montisConfiguration : undefined;
};

const MontisDefault : MontisModel = {
    clothing_style: 'techwear',
    pants_color: '#4B5361',
    shirt_top_color: '#35455B',
    sneakwers_color: '#35455B'
}

@Service()
export class MontisService {

    private storage = inject(StorageService);

    configuration = signal<MontisModel>(loadMontisConfiguration(this.storage) ?? MontisDefault);

    public saveConfiguration(newConfig: MontisModel){
        this.storage.setItem('montisConfiguration', newConfig);
        this.configuration.set(newConfig);
    }
}
