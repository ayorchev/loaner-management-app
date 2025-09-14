import { Routes, Route, BrowserRouter } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import  ChevronTemplate  from './templates/ChevronTemplate';

const RequestPage = lazy(() => import('./pages/RequestPage'))
const AdminPage = lazy(() => import('./pages/AdminPage'))


export interface AppProps{
  userName: string;
  userEmail: string; 
}

export const App = ()=> {

  return (<BrowserRouter>
      <ChevronTemplate>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<RequestPage />}/>
            <Route path="/admin" element={<AdminPage  />}/>
          </Routes>
        </Suspense>
      </ChevronTemplate>
      </BrowserRouter>

  )
}

