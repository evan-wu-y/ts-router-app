import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider, createRouter } from '@tanstack/react-router'

import * as TanStackQueryProvider from './integrations/tanstack-query/root-provider.tsx'

import reportWebVitals from './reportWebVitals.ts'

import NProgress from 'nprogress'
import 'nprogress/nprogress.css'

import './styles.css'

// Import the generated route tree
import { routeTree } from './routeTree.gen'
import { LoadingSpinner } from './components/loading-spinner.tsx'

NProgress.configure({ showSpinner: false })

// Create a new router instance

const TanStackQueryProviderContext = TanStackQueryProvider.getContext()
const router = createRouter({
  routeTree,
  context: {
    ...TanStackQueryProviderContext,
  },
  defaultPreload: 'intent',
  scrollRestoration: true,
  defaultStructuralSharing: true,
  defaultViewTransition: {
    types: ['slide'],
  },
  defaultPreloadStaleTime: 0,
  defaultPendingComponent: () => <LoadingSpinner />,
})

router.subscribe('onBeforeNavigate', ({ pathChanged }) => {
  if (pathChanged) {
    console.log('onBeforeNavigate')
    NProgress.start()
  }
})

router.subscribe('onResolved', () => {
  console.log('onResolved')
  NProgress.done()
})

// Register the router instance for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

// Render the app
const rootElement = document.getElementById('app')
if (rootElement && !rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)
  root.render(
    <StrictMode>
      <TanStackQueryProvider.Provider {...TanStackQueryProviderContext}>
        <RouterProvider router={router} />
      </TanStackQueryProvider.Provider>
    </StrictMode>,
  )
}

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals()
