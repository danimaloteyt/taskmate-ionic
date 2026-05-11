import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonAvatar, IonBadge, IonCard, IonCardHeader, IonCardSubtitle, IonCardContent, IonChip, IonLabel, IonList, IonItem, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { school, calendar } from 'ionicons/icons';

@Component({
  selector: 'app-tab3',
  templateUrl: 'perfil.page.html',
  styleUrls: ['perfil.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonAvatar, IonBadge, IonCard, IonCardHeader, IonCardSubtitle, IonCardContent, IonChip, IonLabel, IonList, IonItem, IonIcon],
})
export class Tab3Page {
  constructor() {
    addIcons({ school, calendar });
  }
}
