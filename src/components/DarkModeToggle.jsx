import React from 'react'
import Button from '@mui/material/Button'
import styles from '../styles/DarkMode.module.css'

const DarkModeToggle = ({ darkMode, onToggle }) => {
  return (
    <Button
      variant="outlined"
      color="inherit"
      className={styles.toggleButton}
      onClick={onToggle}
      sx={{ my: 2, textTransform: 'none', fontWeight: 600 }}
    >
      {darkMode ? 'Toggle Light Mode' : 'Toggle Dark Mode'}
    </Button>
  )
}

export default DarkModeToggle
