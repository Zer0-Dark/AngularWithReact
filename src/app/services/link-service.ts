import { Injectable, signal } from '@angular/core';
import { Link } from '../models/link.type';

@Injectable({
  providedIn: 'root'

}
)
export class LinkService {


  // the state (signal)
  links = signal<Link[]>([
    {
      id: 1,
      title: 'X',
      url: 'https://www.google.com/?zx=1777191990972',
      isActive: false
    }
    ,
    {
      id: 2,
      title: 'insta',
      url: 'https://www.google.com/?zx=1777191990972',
      isActive: true
    }
  ])

  // add methouds setters getters etc 

  addLink(title: string, url: string) {
    console.log('being added')
    this.links.update(
      (prev) =>
        [...prev,
        {
          id: Date.now(),
          title: title,
          url: url,
          isActive: false
        }])
  }
}
