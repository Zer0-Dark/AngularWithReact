import { Routes } from '@angular/router';
import { PreviewComponent } from './preview-component/preview-component';
import { ManageComponent } from './manage-component/manage-component';

export const routes: Routes = [
  {
    path: '', component: PreviewComponent
  },
  {
    path:'manage',component:ManageComponent
  }
];
