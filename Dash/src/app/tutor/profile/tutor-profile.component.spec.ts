import { FormBuilder } from '@angular/forms';
import { TestBed } from '@angular/core/testing';
import { TutorProfileComponent } from './tutor-profile.component';

describe('TutorProfileComponent', () => {
  it('requires a display name before the profile form is valid', () => {
    TestBed.configureTestingModule({ providers: [FormBuilder] });
    const component = TestBed.runInInjectionContext(() => new TutorProfileComponent({} as never, {} as never));
    component.profileForm.patchValue({ displayName: '' });
    expect(component.profileForm.invalid).toBeTrue();
    component.profileForm.patchValue({ displayName: 'Naledi Mokoena' });
    expect(component.profileForm.controls.displayName.valid).toBeTrue();
  });
});
