import { HomePageComponent } from './Pages/home-page/home-page.component';
import { SchoolcentresComponent } from './Pages/schoolcentres/schoolcentres.component';
import { ExampaperspageComponent } from './Pages/exampaperspage/exampaperspage.component';
import { SubjectsComponent } from './Pages/subjects/subjects.component';
import { SubjectyearspageComponent } from './Pages/subjectyearspage/subjectyearspage.component';
import { CentredetailspageComponent } from './Pages/centredetailspage/centredetailspage.component';
import { TutorsPageComponent } from './Pages/tutors-page/tutors-page.component';
import { TutorProfilePageComponent } from './Pages/tutor-profile-page/tutor-profile-page.component';
export const routes = [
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
    {
        path: 'tutors',
        component: TutorsPageComponent
    },
    {
        path: 'tutors/:slug',
        component: TutorProfilePageComponent
    },
];
