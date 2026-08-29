import { useRef, useState, type ChangeEvent } from 'react'

export default function PhotoUpload() {
  const [photos, setPhotos] = useState<string[]>([])
  const inputRef = useRef<HTMLInputElement>(null)

  const handleSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? [])
    if (files.length === 0) return
    const urls = files.map((f) => URL.createObjectURL(f))
    setPhotos((prev) => [...prev, ...urls])
    e.target.value = ''
  }

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index))
  }

  return (
    <div
      onClick={() => inputRef.current?.click()}
      className="flex h-[319px] w-full cursor-pointer flex-col overflow-hidden rounded-[15px] bg-white/10 transition-colors duration-200 hover:bg-white/15 md:h-[547px]"
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleSelect}
      />

      {photos.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="h-12 w-12 text-white/80"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z"
            />
          </svg>
          <div>
            <p className="font-sans text-[18px] leading-[1.2] text-white">
              Upload your photos
            </p>
            <p className="mt-1 font-sans text-[14px] leading-[1.2] text-white/70">
              Click to add photos from your device
            </p>
          </div>
        </div>
      ) : (
        <div className="grid flex-1 grid-cols-3 gap-2 overflow-y-auto p-2">
          {photos.map((url, i) => (
            <div
              key={url + i}
              className="group relative aspect-square overflow-hidden rounded-[8px]"
            >
              <img
                src={url}
                alt={`Uploaded ${i + 1}`}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  removePhoto(i)
                }}
                className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition-opacity duration-200 hover:bg-black/80 group-hover:opacity-100"
                aria-label="Remove photo"
              >
                ×
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              inputRef.current?.click()
            }}
            className="flex aspect-square items-center justify-center rounded-[8px] border border-dashed border-white/40 text-white/70 transition-colors duration-200 hover:bg-white/10 hover:text-white"
            aria-label="Add more photos"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="h-8 w-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4.5v15m7.5-7.5h-15"
              />
            </svg>
          </button>
        </div>
      )}
    </div>
  )
}
