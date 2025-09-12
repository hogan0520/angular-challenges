import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  contentChild,
  input,
  output,
  TemplateRef,
} from '@angular/core';
import { CardRowDirective } from './card-row.directive';

@Component({
  selector: 'app-card',
  template: `
    <!-- 使用具名内容插槽获取图片内容 -->
    <ng-content select="[card-img]"></ng-content>

    <section>
      @for (item of list(); track item.id) {
        <!-- 使用 ng-container 与 ngTemplateOutlet 来渲染列表 -->
        <ng-container
          *ngTemplateOutlet="
            itemTemplate();
            context: { $implicit: item }
          "></ng-container>
      }
    </section>

    <button
      class="rounded-sm border border-blue-500 bg-blue-300 p-2"
      (click)="add.emit()">
      Add
    </button>
  `,
  imports: [NgTemplateOutlet],
  host: {
    // 去掉顶层div，以host元素作为根元素，这样就可以将外部class与内部class共同作用在同一个元素上
    class: 'flex w-fit flex-col gap-3 rounded-md border-2 border-black p-4',
  },
})
export class CardComponent {
  // 传入数据不指定具体类型，要求必须有id属性
  readonly list = input<{ id: number }[]>([]);
  // 发出add事件，由外部接收并处理
  readonly add = output();
  // 从content中获取列表的template
  readonly itemTemplate = contentChild.required(CardRowDirective, {
    read: TemplateRef,
  });
}
