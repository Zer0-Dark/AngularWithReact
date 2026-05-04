import { Component, inject } from '@angular/core';
import { LinkService } from '../services/link-service';

@Component({
  selector: 'app-manage-component',
  imports: [],
  templateUrl: './manage-component.html',
  styleUrl: './manage-component.css',
})
export class ManageComponent {
  linksService = inject(LinkService);
  links = this.linksService;

  addNewLink(titleElement: HTMLInputElement, urlElemnt: HTMLInputElement) {
    const title = titleElement.value;
    const url = urlElemnt.value;

    console.log(title, url)
    this.linksService.addLink(title, url);

    titleElement.value = '';
    urlElemnt.value = '';

  }
}
