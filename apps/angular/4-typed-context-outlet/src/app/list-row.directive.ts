import { Directive, input } from '@angular/core';

interface ListRowContext<T> {
  $implicit: T;
  index: number;
}

@Directive({
  selector: 'ng-template[listRow]',
})
export class ListRowDirective<T> {
  readonly listRow = input.required<T[]>();

  static ngTemplateContextGuard<T>(
    dir: ListRowDirective<T>,
    ctr: unknown,
  ): ctr is ListRowContext<T> {
    return true;
  }
}
