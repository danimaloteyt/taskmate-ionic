import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonList,
  IonItem,
  IonCheckbox,
  IonBadge,
  IonIcon,
  IonFab,
  IonFabButton,
  ModalController,
  ToastController,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { add, clipboardOutline } from 'ionicons/icons';
import { Task } from '../models/task.model';
import { TaskService } from '../services/task.service';
import { AddTaskModalComponent } from '../components/add-task-modal/add-task-modal.component';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tareas.page.html',
  styleUrls: ['tareas.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonSearchbar,
    IonSegment,
    IonSegmentButton,
    IonLabel,
    IonList,
    IonItem,
    IonCheckbox,
    IonBadge,
    IonIcon,
    IonFab,
    IonFabButton,
  ],
})
export class Tab2Page {
  tasks: Task[] = [];
  filteredTasks: Task[] = [];
  selectedFilter = 'all';

  constructor(
    private taskService: TaskService,
    private router: Router,
    private modalCtrl: ModalController,
    private toastCtrl: ToastController
  ) {
    addIcons({ add, clipboardOutline });
  }

  ionViewWillEnter() {
    this.tasks = this.taskService.getTasks();
    this.applyFilter();
  }

  filterTasks(event: Event) {
    const query = (event.target as HTMLInputElement)?.value?.toLowerCase() || '';
    const base = this.getTasksByCurrentFilter();
    this.filteredTasks = base.filter((t) => t.title.toLowerCase().includes(query));
  }

  applyFilter() {
    this.filteredTasks = this.getTasksByCurrentFilter();
  }

  onToggle(task: Task) {
    this.taskService.toggleComplete(task.id);
    this.tasks = this.taskService.getTasks();
    this.applyFilter();
  }

  goToDetail(id: number) {
    this.router.navigate(['/task', id]);
  }

  async openAddModal() {
    const modal = await this.modalCtrl.create({ component: AddTaskModalComponent });
    await modal.present();

    const { data } = await modal.onWillDismiss();
    if (data) {
      this.taskService.addTask({
        title: data.title,
        description: data.description,
        priority: data.priority,
        completed: false,
      });
      this.tasks = this.taskService.getTasks();
      this.applyFilter();

      const toast = await this.toastCtrl.create({
        message: 'Tarea creada correctamente',
        duration: 2000,
        position: 'bottom',
        color: 'success',
      });
      await toast.present();
    }
  }

  private getTasksByCurrentFilter(): Task[] {
    if (this.selectedFilter === 'pending') return this.tasks.filter((t) => !t.completed);
    if (this.selectedFilter === 'done') return this.tasks.filter((t) => t.completed);
    return [...this.tasks];
  }
}
