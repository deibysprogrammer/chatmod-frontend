import { RenderInstruction, ValidateResult } from 'aurelia-validation';

interface AureliaElement extends Element {
  au?: {
    controller?: {
      viewModel?: CustomInputViewModel;
    };
  };
}

export interface CustomInputViewModel {
  errorMessage: string;
  _erroresActivos?: ValidateResult[];
}

export class CustomRenderer {
  public render(instruction: RenderInstruction): void {
    for (const { result, elements } of instruction.unrender) {
      for (const element of elements) {
        this.remove(element as AureliaElement, result);
      }
    }

    for (const { result, elements } of instruction.render) {
      for (const element of elements) {
        this.add(element as AureliaElement, result);
      }
    }
  }

  private add(element: AureliaElement, result: ValidateResult): void {
    if (!result.valid) {
      const vm = element.au?.controller?.viewModel;

      if (vm) {
        if (!vm._erroresActivos) {
          vm._erroresActivos = [];
        }

        vm._erroresActivos.push(result);

        vm.errorMessage = vm._erroresActivos[0].message;
      }

      element.classList.add('has-error');
    }
  }

  private remove(element: AureliaElement, result: ValidateResult): void {
    const vm = element.au?.controller?.viewModel;

    if (vm && vm._erroresActivos) {
      vm._erroresActivos = vm._erroresActivos.filter((e) => e.id !== result.id);

      vm.errorMessage =
        vm._erroresActivos.length > 0 ? vm._erroresActivos[0].message : '';
    }

    if (!vm || !vm._erroresActivos || vm._erroresActivos.length === 0) {
      element.classList.remove('has-error');
    }
  }
}
