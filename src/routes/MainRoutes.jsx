import { lazy } from 'react';

// project imports
import Loadable from 'components/Loadable';
import DashboardLayout from 'layout/Dashboard';
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Institutes from "../pages/Institutes";
import Departments from "../pages/Departments";
import Events from "../pages/Events";


// render- Dashboard
const DashboardDefault = Loadable(lazy(() => import('pages/dashboard/default')));

<<<<<<< HEAD
// render - color
const Color = Loadable(lazy(() => import('pages/component-overview/color')));
const Typography = Loadable(lazy(() => import('pages/component-overview/typography')));
const Shadow = Loadable(lazy(() => import('pages/component-overview/shadows')));

// render - sample page


=======
>>>>>>> 020f1eb8d51add7e7419c5c78661411620d035da

// ==============================|| MAIN ROUTING ||============================== //

const MainRoutes = {
  path: '/',
  element: <DashboardLayout />,
  children: [
    {
      path: '/',
      element: <DashboardDefault />
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'default',
          element: <DashboardDefault />
        }
      ]
    },
    {
      path: 'institutes',
      element: <Institutes />,

    },
    {
      path: 'departments',
      element: <Departments />
    },
    {
      path: 'events',
      element: <Events />
    },
    {
      path: 'login',
      element: <Login />
    },

  ]
};

export default MainRoutes;
