import { Routes } from '@angular/router';
import { HomePageComponent } from './Pages/home-page/home-page.component';
import { SchoolcentresComponent } from './Pages/schoolcentres/schoolcentres.component';
import { ExampaperspageComponent } from './Pages/exampaperspage/exampaperspage.component';
import { SubjectsComponent } from './Pages/subjects/subjects.component';
import { SubjectyearspageComponent } from './Pages/subjectyearspage/subjectyearspage.component';
import { CentredetailspageComponent } from './Pages/centredetailspage/centredetailspage.component';



export const routes: Routes = [
  {
    title: 'Second Chance Directory | South Africa',
    path: '',
    component: HomePageComponent
  },
  {
    title: 'Learning Centres | Second Chance Directory',
    path: 'learning-centres',
    component: SchoolcentresComponent
  },
  {
    title: 'Grade 12 Exam Papers | Second Chance Directory',
    path: 'subjects',
    component: SubjectsComponent
  },
  {
    path: 'Subjects',
    pathMatch: 'full',
    redirectTo: 'subjects'
  },
  {
    title: 'Choose an Exam Year | Second Chance Directory',
    path: 'subject/:subjectName',
    component: SubjectyearspageComponent
  },
  {
    title: 'NSC Examination Papers | Second Chance Directory',
    path: 'papers/:subjectName/:year',
    component: ExampaperspageComponent
  },
  {
    title: 'Learning Centre Details | Second Chance Directory',
    path: 'centre/:slug',
    component: CentredetailspageComponent
  },
];
