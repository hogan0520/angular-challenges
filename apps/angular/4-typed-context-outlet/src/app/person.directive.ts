import { Directive, input } from '@angular/core';
interface PersonContext<T> {
  $implicit: T;
  age: number;
}
@Directive({
  selector: 'ng-template[person]',
})
export class PersonDirective<T> {
  readonly person = input.required<T>();

  static ngTemplateContextGuard<T>(
    dir: PersonDirective<T>,
    ctr: unknown,
  ): ctr is PersonContext<T> {
    return true;
  }
}
