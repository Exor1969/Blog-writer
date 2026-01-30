import { Node, mergeAttributes } from '@tiptap/core'
import { ReactNodeViewRenderer } from '@tiptap/react'
import YouTubeComponent from './YouTubeComponent'

export interface YouTubeOptions {
  addPasteHandler: boolean
  allowFullscreen: boolean
  autoplay: boolean
  ccLanguage?: string
  ccLoadPolicy?: boolean
  controls: boolean
  disableKBcontrols: boolean
  enableIFrameApi: boolean
  endTime: number
  interfaceLanguage?: string
  ivLoadPolicy: number
  loop: boolean
  modestBranding: boolean
  HTMLAttributes: Record<string, any>
  inline: boolean
  nocookie: boolean
  origin: string
  playlist: string
  progressBarColor?: string
  width: number
  height: number
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    youtube: {
      setYoutubeVideo: (options: {
        src: string
        width?: number
        height?: number
        start?: number
      }) => ReturnType
    }
  }
}

export const YouTube = Node.create<YouTubeOptions>({
  name: 'youtube',

  addOptions() {
    return {
      addPasteHandler: true,
      allowFullscreen: true,
      autoplay: false,
      ccLanguage: undefined,
      ccLoadPolicy: undefined,
      controls: true,
      disableKBcontrols: false,
      enableIFrameApi: false,
      endTime: 0,
      interfaceLanguage: undefined,
      ivLoadPolicy: 0,
      loop: false,
      modestBranding: false,
      HTMLAttributes: {},
      inline: false,
      nocookie: false,
      origin: '',
      playlist: '',
      progressBarColor: undefined,
      width: 640,
      height: 480,
    }
  },

  inline() {
    return this.options.inline
  },

  group() {
    return this.options.inline ? 'inline' : 'block'
  },

  draggable: true,

  addAttributes() {
    return {
      src: {
        default: null,
      },
      start: {
        default: 0,
      },
      width: {
        default: this.options.width,
      },
      height: {
        default: this.options.height,
      },
    }
  },

  parseHTML() {
    return [
      {
        tag: 'div[data-youtube-video] iframe',
      },
    ]
  },

  addCommands() {
    return {
      setYoutubeVideo:
        (options: { src: string; width?: number; height?: number; start?: number }) =>
        ({ commands }) => {
          if (!isValidYouTubeUrl(options.src)) {
            return false
          }

          return commands.insertContent({
            type: this.name,
            attrs: options,
          })
        },
    }
  },

  addPasteHandler() {
    if (!this.options.addPasteHandler) {
      return {}
    }

    return {
      pasteHandler: ({ text }: { text: string }) => {
        if (!isValidYouTubeUrl(text)) {
          return false
        }

        this.editor.commands.setYoutubeVideo({
          src: text,
        })

        return true
      },
    }
  },

  renderHTML({ HTMLAttributes }) {
    const embedUrl = getEmbedUrlFromYoutubeUrl({
      url: HTMLAttributes.src,
      allowFullscreen: this.options.allowFullscreen,
      autoplay: this.options.autoplay,
      ccLanguage: this.options.ccLanguage,
      ccLoadPolicy: this.options.ccLoadPolicy,
      controls: this.options.controls,
      disableKBcontrols: this.options.disableKBcontrols,
      enableIFrameApi: this.options.enableIFrameApi,
      endTime: this.options.endTime,
      interfaceLanguage: this.options.interfaceLanguage,
      ivLoadPolicy: this.options.ivLoadPolicy,
      loop: this.options.loop,
      modestBranding: this.options.modestBranding,
      nocookie: this.options.nocookie,
      origin: this.options.origin,
      playlist: this.options.playlist,
      progressBarColor: this.options.progressBarColor,
      startAt: HTMLAttributes.start || 0,
    })

    HTMLAttributes.src = embedUrl
    return [
      'div',
      { 'data-youtube-video': '' },
      [
        'iframe',
        mergeAttributes(
          this.options.HTMLAttributes,
          {
            width: this.options.width,
            height: this.options.height,
            allowfullscreen: this.options.allowFullscreen,
            autoplay: this.options.autoplay,
            ccLanguage: this.options.ccLanguage,
            ccLoadPolicy: this.options.ccLoadPolicy,
            disableKBcontrols: this.options.disableKBcontrols,
            enableIFrameApi: this.options.enableIFrameApi,
            endTime: this.options.endTime,
            interfaceLanguage: this.options.interfaceLanguage,
            ivLoadPolicy: this.options.ivLoadPolicy,
            loop: this.options.loop,
            modestBranding: this.options.modestBranding,
            origin: this.options.origin,
            playlist: this.options.playlist,
            progressBarColor: this.options.progressBarColor,
          },
          HTMLAttributes
        ),
      ],
    ]
  },

  addNodeView() {
    return ReactNodeViewRenderer(YouTubeComponent)
  },
})

// Helper functions
export const YOUTUBE_REGEX_GLOBAL =
  /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})(?:[?&]t=(\d+))?/g

export function isValidYouTubeUrl(url: string) {
  return url.match(YOUTUBE_REGEX_GLOBAL)
}

export function getYoutubeVideoId(url: string) {
  const match = url.match(YOUTUBE_REGEX_GLOBAL)
  if (!match) return null

  const idMatch = url.match(/(?:v=|\/embed\/|\/shorts\/|youtu\.be\/)([a-zA-Z0-9_-]{11})/)
  return idMatch ? idMatch[1] : null
}

interface GetEmbedUrlOptions {
  url: string
  allowFullscreen?: boolean
  autoplay?: boolean
  ccLanguage?: string
  ccLoadPolicy?: boolean
  controls?: boolean
  disableKBcontrols?: boolean
  enableIFrameApi?: boolean
  endTime?: number
  interfaceLanguage?: string
  ivLoadPolicy?: number
  loop?: boolean
  modestBranding?: boolean
  nocookie?: boolean
  origin?: string
  playlist?: string
  progressBarColor?: string
  startAt?: number
}

export function getEmbedUrlFromYoutubeUrl(options: GetEmbedUrlOptions): string {
  const {
    url,
    allowFullscreen,
    autoplay,
    ccLanguage,
    ccLoadPolicy,
    controls,
    disableKBcontrols,
    enableIFrameApi,
    endTime,
    interfaceLanguage,
    ivLoadPolicy,
    loop,
    modestBranding,
    nocookie,
    origin,
    playlist,
    progressBarColor,
    startAt,
  } = options

  const videoId = getYoutubeVideoId(url)

  if (!videoId) {
    return url
  }

  const params: Record<string, any> = {
    autoplay: autoplay ? 1 : 0,
    controls: controls ? 1 : 0,
    rel: 0,
    modestbranding: modestBranding ? 1 : 0,
  }

  if (startAt) params.start = startAt
  if (endTime) params.end = endTime
  if (ccLanguage) params.cc_lang_pref = ccLanguage
  if (ccLoadPolicy) params.cc_load_policy = 1
  if (disableKBcontrols) params.disablekb = 1
  if (enableIFrameApi) params.enablejsapi = 1
  if (interfaceLanguage) params.hl = interfaceLanguage
  if (ivLoadPolicy) params.iv_load_policy = ivLoadPolicy
  if (loop) params.loop = 1
  if (origin) params.origin = origin
  if (playlist) params.playlist = playlist
  if (progressBarColor) params.color = progressBarColor

  const queryString = new URLSearchParams(params).toString()
  const domain = nocookie ? 'www.youtube-nocookie.com' : 'www.youtube.com'

  return `https://${domain}/embed/${videoId}?${queryString}`
}