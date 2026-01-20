import { INavData } from '@coreui/angular';

export const navItems: INavData[] = [
  {
    name: 'Tareas',
    url: '/dashboard',
    iconComponent: { name: 'cil-list' },
    badge: {
      color: 'primary',
      text: 'Módulo'
    }
  },
];
