import React from 'react'

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex min-h-[100px] items-center justify-center">
      <div className="relative h-12 w-12">
        <div className="absolute h-full w-full animate-spin rounded-full border-4 border-b-gray-200 border-l-gray-200 border-r-primary border-t-primary" />
      </div>
    </div>
  )
}
