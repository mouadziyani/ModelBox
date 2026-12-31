import { Routes } from '@angular/router';
import { NotFound } from './components/not-found/not-found';
import { Comparateur } from './pages/comparateur/comparateur';
import { Catalogue } from './pages/catalogue/catalogue';
import { ModelDetail } from './pages/model-detail/model-detail';

export const routes: Routes = [
    {path: '' , component: Catalogue},
    {path: 'models/:id', component:ModelDetail},
    {path: 'comparateur', component:Comparateur},
    {path:'**' , component:NotFound},

];
