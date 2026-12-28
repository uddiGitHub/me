import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import './style.css'
import {profile} from './profile'

export const metadata={title:profile.name || 'Portfolio'}
export default function Layout({children}){
  return <html lang="en"><body>{children}</body></html>
}
