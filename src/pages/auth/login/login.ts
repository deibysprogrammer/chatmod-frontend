import './login.css';
import { inject, NewInstance } from 'aurelia-framework';
import {
  validateTrigger,
  ValidationController,
  ValidationRules,
} from 'aurelia-validation';
import { CustomRenderer } from 'helpers/custom-renderer';

@inject(NewInstance.of(ValidationController))
export class Login {
  isSubmitting: boolean = false;
  controller: ValidationController;
  user = {
    usernameOrEmail: '',
    password: '',
  };

  constructor(controller: ValidationController) {
    this.controller = controller;

    this.controller.addRenderer(new CustomRenderer());
    this.controller.validateTrigger = validateTrigger.changeOrBlur;

    ValidationRules.ensure('usernameOrEmail')
      .required()
      .withMessage('El usuario o correo electrónico es obligatorio')
      .ensure('password')
      .required()
      .withMessage('La contraseña es obligatoria')
      .minLength(8)
      .withMessage('La contraseña debe tener al menos 8 caracteres')
      .maxLength(16)
      .withMessage('La contraseña debe tener al menos 16 caracteres')
      .on(this.user);
  }

  login() {
    this.controller.validate().then((res) => {
      if (res.valid) {
        this.isSubmitting = true;
        // Simular inicio de sesión
        setTimeout(() => {
          this.isSubmitting = false;
        }, 2000);
      }
    });
  }
}
