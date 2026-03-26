import './app.css';
import { PLATFORM } from 'aurelia-framework';
import { Router, RouterConfiguration } from 'aurelia-router';

export class App {
  public router: Router;

  configureRouter(config: RouterConfiguration, router: Router): void {
    config.title = 'ChatMod';
    config.options.pushState = true;
    config.options.root = '/';
    config.map([
      {
        route: ['', 'home'],
        name: 'home',
        moduleId: PLATFORM.moduleName('./pages/home/home'),
        nav: true,
        title: 'Home',
      },
      {
        route: 'register',
        name: 'register',
        moduleId: PLATFORM.moduleName('./pages/auth/register/register'),
        nav: true,
        title: 'Register',
      },
      {
        route: 'login',
        name: 'login',
        moduleId: PLATFORM.moduleName('./pages/auth/login/login'),
        nav: true,
        title: 'Login',
      },
      {
        route: 'chat',
        name: 'chat',
        moduleId: PLATFORM.moduleName('./pages/chat/chat'),
        nav: true,
        title: 'Chat',
      },
    ]);

    this.router = router;
  }
}
