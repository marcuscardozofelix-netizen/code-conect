import { Prompt } from 'next/font/google'

import { Aside } from '@/app/components/Aside'
import styles from '@/app/globals.css'
import { SearchForm } from '@/app/components/SearchForm'

export const metadata = {
  title: 'Code Connect',
  description: 'Uma rede social para devs!',
}

const prompt = Prompt({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  display: 'swap',
})

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br" className={prompt.className}>
      <body>
        <div className='app-container'>
          <div>
            <Aside />
          </div>
          <div className='main-content'>
           <SearchForm />
            {children}
          </div>
        </div>
      </body>
    </html>
  )
}