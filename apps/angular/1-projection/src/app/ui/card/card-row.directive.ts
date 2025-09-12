import { Directive, input } from '@angular/core';

export interface CardRowContext<T> {
  $implicit: T;
}

/**
 * 通过 directive 来提供 ngTemplateContextGuard 静态方法，达到type check的目的
 */
@Directive({
  selector: 'ng-template[cardRow]', // 必须指定此指令使用在ng-template上
})
export class CardRowDirective<T> {
  readonly cardRow = input.required<T[]>();

  static ngTemplateContextGuard<TContext>(
    dir: CardRowDirective<TContext>,
    ctx: unknown,
  ): ctx is CardRowContext<TContext> {
    return true;
  }
}
