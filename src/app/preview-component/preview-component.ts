import { Component, computed, inject } from '@angular/core';
import { LinkService } from '../services/link-service';

@Component({
  selector: 'app-preview-component',
  imports: [],
  templateUrl: './preview-component.html',
  styleUrl: './preview-component.css',

})
export class PreviewComponent {

  linksService = inject(LinkService);
  links = this.linksService.links;



}
