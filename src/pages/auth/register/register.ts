import { inject, NewInstance } from 'aurelia-dependency-injection';
import {
  validateTrigger,
  ValidationController,
  ValidationRules,
} from 'aurelia-validation';
import { CustomRenderer } from '../../../helpers/custom-renderer';
import './register.css';

@inject(NewInstance.of(ValidationController))
export class Register {
  isSubmitting: boolean = false;
  controller: ValidationController;
  user = {
    firstname: '',
    lastname: '',
    username: '',
    email: '',
    password: '',
  };

  constructor(controller: ValidationController) {
    this.controller = controller;

    this.controller.addRenderer(new CustomRenderer());
    this.controller.validateTrigger = validateTrigger.changeOrBlur;

    ValidationRules.ensure('firstname')
      .required()
      .withMessage('El nombre es obligatorio')
      .ensure('lastname')
      .required()
      .withMessage('El apellido es obligatorio')
      .ensure('username')
      .required()
      .withMessage('El nombre de usuario es obligatorio')
      .minLength(3)
      .withMessage('El nombre de usuario debe tener al menos 3 caracteres')
      .ensure('email')
      .required()
      .withMessage('El correo es obligatorio')
      .email()
      .withMessage('Correo inválido')
      .ensure('password')
      .required()
      .withMessage('La contraseña es obligatoria')
      .minLength(8)
      .withMessage('La contraseña debe tener al menos 8 caracteres')
      .maxLength(16)
      .withMessage('La contraseña debe tener al menos 16 caracteres')
      .on(this.user);
  }

  register() {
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
