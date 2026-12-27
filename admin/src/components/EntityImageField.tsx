import DeleteIcon from '@mui/icons-material/Delete'
import ImageIcon from '@mui/icons-material/Image'
import UploadIcon from '@mui/icons-material/Upload'
import { Avatar, Box, Button, Stack, Typography } from '@mui/material'
import { useEffect, useMemo } from 'react'

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024
export const ACCEPTED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp'])

interface EntityImageFieldProps {
  label: string
  uploadLabel: string
  removeLabel: string
  noImageLabel: string
  fallbackText?: string
  existingUrl: string | null
  pendingFile: File | null
  markedForRemoval: boolean
  variant?: 'circular' | 'rounded'
  disabled?: boolean
  error?: string | null
  onSelectFile: (file: File) => void
  onRemove: () => void
  onValidationError: (message: string) => void
  tooLargeMessage: string
  invalidTypeMessage: string
}

export function EntityImageField({
  label,
  uploadLabel,
  removeLabel,
  noImageLabel,
  fallbackText,
  existingUrl,
  pendingFile,
  markedForRemoval,
  variant = 'rounded',
  disabled = false,
  error,
  onSelectFile,
  onRemove,
  onValidationError,
  tooLargeMessage,
  invalidTypeMessage,
}: EntityImageFieldProps) {
  const previewUrl = useMemo(() => {
    if (!pendingFile) return null
    return typeof URL.createObjectURL === 'function' ? URL.createObjectURL(pendingFile) : null
  }, [pendingFile])

  useEffect(() => {
    return () => {
      if (previewUrl && typeof URL.revokeObjectURL === 'function') {
        URL.revokeObjectURL(previewUrl)
      }
    }
  }, [previewUrl])

  const effectiveUrl = pendingFile ? previewUrl : markedForRemoval ? null : existingUrl
  const hasImage = Boolean(pendingFile || (!markedForRemoval && existingUrl))

  const handleChange = (file: File | undefined) => {
    if (!file) return
    if (file.type && !ACCEPTED_IMAGE_TYPES.has(file.type)) {
      onValidationError(invalidTypeMessage)
      return
    }
    if (file.size > MAX_IMAGE_BYTES) {
      onValidationError(tooLargeMessage)
      return
    }
    onSelectFile(file)
  }

  return (
    <Box sx={{ border: 1, borderColor: error ? 'error.main' : 'divider', borderRadius: 2, p: 2 }}>
      <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
        {label}
      </Typography>
      <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
        <Avatar
          variant={variant}
          src={effectiveUrl ?? undefined}
          alt={hasImage ? label : noImageLabel}
          sx={{ width: 64, height: 64, bgcolor: 'grey.100', color: 'text.secondary' }}
        >
          {fallbackText ? fallbackText.slice(0, 1) : <ImageIcon />}
        </Avatar>
        <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
          <Button
            component="label"
            variant="outlined"
            size="small"
            startIcon={<UploadIcon />}
            disabled={disabled}
          >
            {uploadLabel}
            <input
              hidden
              type="file"
              accept="image/jpeg,image/png,image/webp"
              data-testid="entity-image-input"
              onChange={(e) => {
                handleChange(e.target.files?.[0])
                e.target.value = ''
              }}
            />
          </Button>
          {hasImage && (
            <Button
              type="button"
              variant="text"
              color="error"
              size="small"
              startIcon={<DeleteIcon />}
              disabled={disabled}
              onClick={onRemove}
            >
              {removeLabel}
            </Button>
          )}
        </Stack>
      </Stack>
      {error && (
        <Typography variant="caption" color="error" sx={{ display: 'block', mt: 1 }}>
          {error}
        </Typography>
      )}
    </Box>
  )
}
