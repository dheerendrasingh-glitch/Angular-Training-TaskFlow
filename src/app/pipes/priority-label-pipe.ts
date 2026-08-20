import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'priorityLabel',
})
export class PriorityLabelPipe implements PipeTransform {
  transform(priority: 'low' | 'medium' | 'high'): string {
    return priority.charAt(0).toUpperCase() + priority.slice(1) + ' Priority';
  }
}
