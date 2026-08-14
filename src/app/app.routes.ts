import { Routes } from '@angular/router';
import { About } from './about/about';

import { Home } from './home/home';
import { Programs } from './programs/programs';
import { Eventdetails } from './eventdetails/eventdetails';
import { Contact } from './contact/contact';
import { Teens } from './teens/teens';
import { Mentors } from './mentors/mentors';
import { Register } from './register/register';
import { Resources } from './resources/resources';
import { Articles } from './articles/articles';
import { Leadershipmaterials } from './leadershipmaterials/leadershipmaterials';
import { Devotionalmaterials } from './devotionalmaterials/devotionalmaterials';
import { Careerguide } from './careerguide/careerguide';


export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'programs', component: Programs },
  { path: 'details', redirectTo: 'details/bible-bootcamp', pathMatch: 'full' },
  { path: 'details/:id', component: Eventdetails },
  { path: 'events', component: Programs },
  { path: 'events/conference', component: Programs },
  { path: 'mission', component: About },
  { path: 'vision', component: About },
  { path: 'values', component: About },
  { path: 'programs/leadership', component: Programs },
  { path: 'teens', component: Teens },
  { path: 'mentors', component: Mentors },
  { path: 'resources', component: Resources },
  { path: 'articles', component: Articles },
  {path: 'leadership', component: Leadershipmaterials},
  {path: 'devotions', component: Devotionalmaterials},
  {path: 'career', component: Careerguide},
  { path: 'contact', component: Contact },
  {path: 'register', component: Register},
  { path: '**', redirectTo: 'home' }
];
