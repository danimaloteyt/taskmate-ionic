import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonIcon,
  IonContent,
  IonItem,
  IonInput,
  IonTextarea,
  ModalController,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { closeCircle, checkmarkCircleOutline } from 'ionicons/icons';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-add-task-modal',
  templateUrl: './add-task-modal.component.html',
  styleUrls: ['./add-task-modal.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    IonIcon,
    IonContent,
    IonItem,
    IonInput,
    IonTextarea,
  ],
})
export class AddTaskModalComponent {
  title = '';
  description = '';
  priority: Task['priority'] = 'media';

  constructor(private modalCtrl: ModalController) {
    addIcons({ closeCircle, checkmarkCircleOutline });
  }

  dismiss() {
    this.modalCtrl.dismiss();
  }

  save() {
    const trimmedTitle = this.title.trim();
    if (!trimmedTitle) return;

    this.modalCtrl.dismiss({
      title: trimmedTitle,
      description: this.description.trim(),
      priority: this.priority,
    });
  }
}
