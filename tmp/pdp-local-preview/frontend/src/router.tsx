import { createBrowserRouter, Navigate, redirect } from 'react-router-dom'
import getCookie from '@/util/cookie'
import { isDemoMode } from '@/config/demo'

import Container from '@/layouts/Container'

import Account from '@/pages/Account'
import Sample from '@/pages/Sample'

import PackageCategory from '@/pages/package/Category'
import Assignments from '@/pages/package/Assignments'
import PackageTask from '@/pages/package/PackageTask'
import PackageKpi from '@/pages/package/PackageKpi'

import PhotoCategory from '@/pages/photo/Category'
import PhotoTask from '@/pages/photo/PhotoTask'
import PhotoKpi from '@/pages/photo/PhotoKpi'

import Login from '@/pages/Login'
import Unauthorized from '@/pages/Unauthorized'
import NotFound from '@/pages/NotFound'

export const router = createBrowserRouter([
  {
    element: <Container />,
    children: [
      {
        path: '/',
        element: <Navigate to="assignments" replace />,
        loader: shouldPrivateRoute,
      },
      {
        path: '/account',
        element: <Account />,
        loader: shouldPrivateRoute,
      },
      {
        path: '/sample',
        element: <Sample />,
        loader: shouldPrivateRoute,
      },
      {
        path: '/assignments',
        element: <Assignments />,
        loader: shouldPrivateRoute,
      },
      {
        path: '/package-task',
        element: <PackageTask />,
        loader: shouldPrivateRoute,
      },
      {
        path: '/package-kpi',
        element: <PackageKpi />,
        loader: shouldPrivateRoute,
      },
      {
        path: '/package-category',
        element: <PackageCategory />,
        loader: shouldPrivateRoute,
      },
      {
        path: '/photo-task',
        element: <PhotoTask />,
        loader: shouldPrivateRoute,
      },
      {
        path: '/photo-kpi',
        element: <PhotoKpi />,
        loader: shouldPrivateRoute,
      },
      {
        path: '/photo-category',
        element: <PhotoCategory />,
        loader: shouldPrivateRoute,
      },
    ],
  },
  {
    children: [
      {
        path: '/ssologin',
        element: <Login />,
        loader: shouldPublicRoute,
      },
      {
        path: '/unauthorized',
        element: <Unauthorized />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
])

function shouldPrivateRoute() {
  if (isDemoMode) return null

  // 로그인 된 사용자만 접급가능
  const accessToken = getCookie('accessToken')
  if (!accessToken) return redirect('/ssologin')
  return null
}

function shouldPublicRoute() {
  if (isDemoMode) return redirect('/')

  // 로그인 되어있는 사용자는 접근 불가능
  const accessToken = getCookie('accessToken')
  if (accessToken) return redirect('/')
  return null
}
