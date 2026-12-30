import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'shared-social-networks',
  imports: [TranslatePipe],
  templateUrl: './shared-social-networks.html',
  styleUrl: './shared-social-networks.scss',
})
export class SharedSocialNetworks {
  readonly socialLinks = [
    { icon: 'github', link: 'https://github.com/AlexanderMontoya' },
    { icon: 'linkedin', link: 'https://www.linkedin.com/in/alexander-josu%C3%A9-montoya-bonifacio/' },
    { icon: 'email', link: 'mailto:montinformatic233@gmail.com' },
  ];
}
