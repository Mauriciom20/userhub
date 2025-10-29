import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterByCity'
})
export class FilterByCityPipe implements PipeTransform {
  transform(users: any[], city: string): any[] {
    if (!users || !city) return users;
    return users.filter(u =>
      u.address.city.toLowerCase().includes(city.toLowerCase())
    );
  }
}
