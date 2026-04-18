import React from 'react'
import ThemeToggleButton from '../ui/theme-toggle-button'

const ThemeChange = () => {
  return (
    <div className='my-20'>
        <div className='w-4xl mx-auto flex justify-center items-center'>
            <ThemeToggleButton/>
            <ThemeToggleButton/>
            <ThemeToggleButton/>
            <ThemeToggleButton/>
            <ThemeToggleButton/>
        </div>
    </div>
  )
}

export default ThemeChange