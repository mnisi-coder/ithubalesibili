import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface OfficialResource {
  name: string;
  description: string;
  icon: string;
  url: string;
}

@Component({
  selector: 'app-official-resources',
  imports: [CommonModule],
  templateUrl: './official-resources.component.html',
  styleUrl: './official-resources.component.scss'
})
export class OfficialResourcesComponent {
  readonly programmeUrl = 'https://www.education.gov.za/Programmes/SecondChanceProgramme.aspx';

  readonly resources: OfficialResource[] = [
    {
      name: 'Accounting',
      description: 'Study guides, lessons and examination support.',
      icon: 'fa-calculator',
      url: 'https://www.education.gov.za/secondchance/CommerceSubjects/Accounting.aspx'
    },
    {
      name: 'English FAL',
      description: 'Language tutorials and study resources.',
      icon: 'fa-book-open',
      url: 'https://www.education.gov.za/secondchance/Languages/EnglishFirstAdditionalLanguage.aspx'
    },
    {
      name: 'Geography',
      description: 'Official subject and examination preparation resources.',
      icon: 'fa-earth-africa',
      url: 'https://www.education.gov.za/secondchance/SocialSubjects/Geography.aspx'
    },
    {
      name: 'History',
      description: 'Source-based learning and examination support.',
      icon: 'fa-landmark',
      url: 'https://www.education.gov.za/secondchance/SocialSubjects/History.aspx'
    },
    {
      name: 'Mathematics',
      description: 'Topic guidance, lessons and practice resources.',
      icon: 'fa-square-root-variable',
      url: 'https://www.education.gov.za/secondchance/MathsSubjects/Mathematics.aspx'
    },
    {
      name: 'Mathematical Literacy',
      description: 'Guided lessons and practical revision material.',
      icon: 'fa-chart-column',
      url: 'https://www.education.gov.za/secondchance/MathsSubjects/MathematicalLiteracy.aspx'
    },
    {
      name: 'Life Sciences',
      description: 'Revision material and official subject support.',
      icon: 'fa-dna',
      url: 'https://www.education.gov.za/secondchance/ScienceSubjects/LifeSciences.aspx'
    }
  ];
}
