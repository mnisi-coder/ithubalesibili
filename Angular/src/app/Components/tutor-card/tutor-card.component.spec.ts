import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TutorCardComponent } from './tutor-card.component';
import { PublicTutor } from '../../models/tutor.model';

describe('TutorCardComponent', () => {
  let fixture: ComponentFixture<TutorCardComponent>;
  const tutor: PublicTutor = {
    id: 1, slug: 'naledi-mokoena', displayName: 'Naledi Mokoena', headline: 'Mathematics tutor',
    profileImageUrl: null, yearsExperience: 4, province: 'Gauteng', city: 'Soshanguve', area: null,
    offersOnline: true, offersInPerson: true, travelRadiusKm: 15, hourlyRate: null, rateNote: null,
    subjects: [{ id: 1, name: 'Mathematics', slug: 'mathematics', levels: ['Grade 12'] }],
    levels: ['Grade 12'], verifiedProfile: true, contact: {}
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [TutorCardComponent], providers: [provideRouter([])] }).compileComponents();
    fixture = TestBed.createComponent(TutorCardComponent);
    fixture.componentInstance.tutor = tutor;
    fixture.detectChanges();
  });

  it('renders API tutor data and a profile link', () => {
    expect(fixture.nativeElement.textContent).toContain('Naledi Mokoena');
    expect(fixture.nativeElement.querySelector('a.profile-link').getAttribute('href')).toBe('/tutors/naledi-mokoena');
  });

  it('does not fabricate a price or WhatsApp link', () => {
    expect(fixture.nativeElement.textContent).toContain('Ask about lesson rates');
    expect(fixture.nativeElement.querySelector('a.whatsapp')).toBeNull();
  });
});
