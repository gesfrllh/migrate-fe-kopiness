export type ButtonNative = 'submit' | 'reset' | 'button'
export type ButtonType = 'solid' | 'outline'
export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl'
export type ButtonVariant = 'primary' | 'danger' | 'success' | 'warning'

export interface NavbarItem {
  title: string,
  link: string,
}