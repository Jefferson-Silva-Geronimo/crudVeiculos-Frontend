import { Routes } from '@angular/router';
import { Login } from './login/login/login';
import { DashboardAdmin } from './dashboard-admin/dashboard-admin';
import { DashboardInclusao } from './dashboard-inclusao/dashboard-inclusao';
import { DashboardEditarCliente } from './dashboard-editar-cliente/dashboard-editar-cliente';
import { Home } from './home/home';
import { PaginaDeCompra } from './pagina-de-compra/pagina-de-compra';
import { PaginaDeConfirmacao } from './pagina-de-confirmacao/pagina-de-confirmacao';
import { Registro } from './registro/registro';

export const routes: Routes = [
    {
      path: "",
      component: Login,
      title: "Login"
    },
    {
      path: "registrar",
      component: Registro,
      title: "Registrar Cliente"
    },
    {
      path: "dashboard",
      component: DashboardAdmin,
      title: "Dashboard - Admin"
    },
    {
      path: "dashboard/edicao/:id",
      component: DashboardInclusao,
      title: "Página de Edição"
    },
    {
      path: "dashboard/incluir",
      component: DashboardInclusao,
      title: "Página de Inclusão"
    },
    {
      path: "dashboard/cliente/edicao/:id",
      component: DashboardEditarCliente,
      title: "Editar Cliente"
    },
    {
      path: "home",
      component: Home,
      title: "Home Veiculos"
    },
    {
      path: "compra",
      component: PaginaDeCompra,
      title: "Página de Compra"
    },
    {
      path: "confirmacao",
      component: PaginaDeConfirmacao,
      title: "Página de Confirmação"
    }
];
