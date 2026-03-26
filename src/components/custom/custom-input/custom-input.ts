import './custom-input.css';
import { bindable, bindingMode } from 'aurelia-framework';
import { ValidateResult } from 'aurelia-validation';

export class CustomInput {
  @bindable customId: string;
  @bindable title: string | null;
  @bindable({ defaultBindingMode: bindingMode.twoWay }) inputValue:
    | string
    | null;
  @bindable placeholder: string | null;

  errorMessage: string | null = null;
  _errorsActive?: ValidateResult[];

  get elementId(): string {
    return `input-${this.customId}`;
  }
}
