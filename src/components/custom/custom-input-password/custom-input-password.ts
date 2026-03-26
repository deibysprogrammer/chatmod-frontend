import './custom-input-password.css';
import { bindable, bindingMode } from 'aurelia-framework';
import { ValidateResult } from 'aurelia-validation';

export class CustomInputPassword {
  @bindable customId: string;
  @bindable title: string | null;
  @bindable({ defaultBindingMode: bindingMode.twoWay }) inputValue:
    | string
    | null;
  @bindable placeholder: string | null;

  errorMessage: string | null = null;
  _errorsActive?: ValidateResult[];
  showPassword = false;

  get elementId(): string {
    return `input-${this.customId}`;
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }
}
