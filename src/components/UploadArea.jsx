import React, { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, Image } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function UploadArea({ variant = 'default' }) {
  const { dispatch } = useApp()
  
  const onDrop = useCallback((acceptedFiles) => {
    const newDrawings = acceptedFiles.map((file, index) => ({
      drawingId: `${Date.now()}-${index}`,
      userId: '1',
      fileName: file.name,
      tags: [],
      storageURL: URL.createObjectURL(file),
      file: file,
      createdAt: new Date().toISOString()
    }))
    
    dispatch({
      type: 'ADD_DRAWINGS',
      payload: newDrawings
    })
  }, [dispatch])
  
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif']
    },
    multiple: true
  })
  
  if (variant === 'dragAndDrop') {
    return (
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
          isDragActive 
            ? 'border-primary bg-primary/5' 
            : 'border-gray-300 hover:border-primary'
        }`}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
            {isDragActive ? (
              <Upload className="w-8 h-8 text-primary" />
            ) : (
              <Image className="w-8 h-8 text-gray-400" />
            )}
          </div>
          
          <div>
            <p className="text-lg font-medium text-gray-900">
              {isDragActive ? 'Drop your drawings here' : 'Upload your drawings'}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Drag and drop or click to select PNG, JPG, or GIF files
            </p>
          </div>
          
          <button
            type="button"
            className="bg-primary text-white px-6 py-2 rounded-md hover:bg-primary/90 transition-colors"
          >
            Choose Files
          </button>
        </div>
      </div>
    )
  }
  
  return (
    <div {...getRootProps()} className="border rounded-lg p-4 text-center cursor-pointer hover:bg-gray-50">
      <input {...getInputProps()} />
      <Upload className="w-6 h-6 mx-auto text-gray-400 mb-2" />
      <p className="text-sm text-gray-600">Click to upload or drag files here</p>
    </div>
  )
}