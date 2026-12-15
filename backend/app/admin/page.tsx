import { cookies } from 'next/headers'
import Dashboard from '../../components/admin/Dashboard'
import Login from '../../components/admin/Login'
import { ADMIN_COOKIE_NAME, verifyAdminToken } from '../../lib/auth'

export const metadata = {
  title: 'Panel administrativo | Jornada de Barbería',
}

export default async function AdminPage() {
  const cookieStore = await cookies()
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value

  if (!verifyAdminToken(token)) {
    return <Login />
  }

  return <Dashboard />
}
