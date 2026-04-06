import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-general-info',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './general-info.component.html',
  styleUrl: './general-info.component.scss'
})
export class GeneralInfoComponent {
  showGeneralInfo = false;
  showMethodologyInfo = false;
  showAboutUs = false;

  toggleGeneralInfo() {
    this.showGeneralInfo = !this.showGeneralInfo;
  }

  toggleMetodologyInfo() {
    this.showMethodologyInfo = !this.showMethodologyInfo;
  }

  toggleAboutUs() {
    this.showAboutUs = !this.showAboutUs;
  }
}
