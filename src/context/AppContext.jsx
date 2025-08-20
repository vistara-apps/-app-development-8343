import React, { createContext, useContext, useReducer } from 'react'

const AppContext = createContext()

const initialState = {
  user: {
    userId: '1',
    email: 'demo@canvasflow.com',
    subscriptionTier: 'free',
    createdAt: new Date().toISOString()
  },
  drawings: [],
  projects: [],
  currentProject: null
}

function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_DRAWINGS':
      return {
        ...state,
        drawings: [...state.drawings, ...action.payload]
      }
    
    case 'UPDATE_DRAWING_TAGS':
      return {
        ...state,
        drawings: state.drawings.map(drawing =>
          drawing.drawingId === action.payload.drawingId
            ? { ...drawing, tags: action.payload.tags }
            : drawing
        )
      }
    
    case 'CREATE_PROJECT':
      return {
        ...state,
        projects: [...state.projects, action.payload]
      }
    
    case 'UPDATE_PROJECT':
      return {
        ...state,
        projects: state.projects.map(project =>
          project.projectId === action.payload.projectId
            ? { ...project, ...action.payload }
            : project
        )
      }
    
    case 'SET_CURRENT_PROJECT':
      return {
        ...state,
        currentProject: action.payload
      }
    
    case 'REORDER_PROJECT_DRAWINGS':
      return {
        ...state,
        currentProject: {
          ...state.currentProject,
          drawingOrder: action.payload
        }
      }
    
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)
  
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}