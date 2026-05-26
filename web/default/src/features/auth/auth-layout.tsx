/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { useSystemConfig } from '@/hooks/use-system-config'
import { Skeleton } from '@/components/ui/skeleton'

type AuthLayoutProps = {
  children: React.ReactNode
}

export function AuthLayout({ children }: AuthLayoutProps) {
  const { t } = useTranslation()
  const { systemName, logo, loading } = useSystemConfig()

  return (
    <div className='bg-background relative grid min-h-svh max-w-none overflow-x-hidden'>
      <div className='bg-muted/45 absolute inset-y-0 left-0 hidden w-[42%] border-r lg:block' />
      <Link
        to='/'
        className='hover:bg-muted absolute top-4 left-4 z-10 flex items-center gap-2 rounded-md px-2 py-1.5 transition-colors sm:top-6 sm:left-6'
      >
        <div className='relative size-8'>
          {loading ? (
            <Skeleton className='absolute inset-0 rounded-md' />
          ) : (
            <img
              src={logo}
              alt={t('Logo')}
              className='ring-border size-8 rounded-md object-cover ring-1'
            />
          )}
        </div>
        {loading ? (
          <Skeleton className='h-6 w-24' />
        ) : (
          <h1 className='text-xl font-medium'>{systemName}</h1>
        )}
      </Link>
      <div className='relative container flex min-h-svh items-center py-20 sm:py-16'>
        <div className='bg-card text-card-foreground ring-border/80 mx-auto flex w-full flex-col justify-center gap-2 rounded-lg px-4 py-8 shadow-xs ring-1 sm:w-[480px] sm:p-8'>
          {children}
        </div>
      </div>
    </div>
  )
}
