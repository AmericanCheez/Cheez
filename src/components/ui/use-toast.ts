import { useState, useEffect } from 'react'
import type { ToastActionElement, ToastProps } from '@/components/ui/toast'

const TOAST_LIMIT = 1

let count = 0
function generateId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER
  return count.toString()
}

type ToasterToast = ToastProps & {
  id: string
  title?: React.ReactNode
  description?: React.ReactNode
  action?: ToastActionElement
  dismiss: () => void
  duration?: number
}

interface ToastState {
  toasts: ToasterToast[]
}

const toastStore = {
  state: { toasts: [] } as ToastState,
  listeners: [] as Array<(state: ToastState) => void>,

  getState: () => toastStore.state,

  setState: (nextState: ToastState | ((prev: ToastState) => ToastState)) => {
    if (typeof nextState === 'function') {
      toastStore.state = nextState(toastStore.state)
    } else {
      toastStore.state = { ...toastStore.state, ...nextState }
    }
    toastStore.listeners.forEach((listener) => listener(toastStore.state))
  },

  subscribe: (listener: (state: ToastState) => void) => {
    toastStore.listeners.push(listener)
    return () => {
      toastStore.listeners = toastStore.listeners.filter((l) => l !== listener)
    }
  },
}

type Toast = Omit<ToasterToast, 'id' | 'dismiss'>

export const toast = ({ ...props }: Toast) => {
  const id = generateId()

  const update = (props: Toast) =>
    toastStore.setState((state) => ({
      ...state,
      toasts: state.toasts.map((t) => (t.id === id ? { ...t, ...props } : t)),
    }))

  const dismiss = () =>
    toastStore.setState((state) => ({
      ...state,
      toasts: state.toasts.filter((t) => t.id !== id),
    }))

  toastStore.setState((state) => ({
    ...state,
    toasts: [{ ...props, id, dismiss }, ...state.toasts].slice(0, TOAST_LIMIT),
  }))

  return { id, dismiss, update }
}

export function useToast() {
  const [state, setState] = useState<ToastState>(toastStore.getState())

  useEffect(() => {
    return toastStore.subscribe(setState)
  }, [])

  useEffect(() => {
    const timeouts: ReturnType<typeof setTimeout>[] = []
    state.toasts.forEach((t) => {
      if (t.duration === Infinity) return
      const timeout = setTimeout(() => t.dismiss(), t.duration || 5000)
      timeouts.push(timeout)
    })
    return () => timeouts.forEach(clearTimeout)
  }, [state.toasts])

  return {
    toast,
    toasts: state.toasts,
  }
}
