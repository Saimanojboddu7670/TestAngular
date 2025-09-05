import { Routes } from '@angular/router';
import { RegistrationComponent } from './user/registration/registration.component';

export const routes: Routes = [
    { path: '', component: RegistrationComponent },  // Set registration component as the default route
    // Add other routes here if needed
  ];